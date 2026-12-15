import { useEffect, useRef, useState, type FormEvent } from "react";
import { useCart } from "../../context/useCart";
import { useDialogOpen } from "../../lib/useDialogOpen";
import { formatVnd } from "../../lib/pricing";
import { CheckIcon, CloseIcon } from "../Icons";
import { Logo } from "../Logo";
import { ContactStep } from "./ContactStep";
import { DeliveryStep } from "./DeliveryStep";
import { OrderSummary } from "./OrderSummary";
import { ReviewStep } from "./ReviewStep";
import {
  EMPTY_CHECKOUT,
  PAYMENT_LABEL,
  validateContact,
  type CheckoutData,
  type ContactField,
  type Payment,
  type PlacedOrder,
} from "./types";

const STEP_LABELS = ["Thông tin", "Giao hàng", "Xác nhận"];
const ORDERS_KEY = "buildco.orders.v1";

type Step = 1 | 2 | 3;

export function CheckoutDialog({ onClose }: { onClose: () => void }) {
  const { lines, totals, clear } = useCart();
  const ref = useDialogOpen(true);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState<Step>(1);
  const [data, setData] = useState<CheckoutData>(EMPTY_CHECKOUT);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [agreed, setAgreed] = useState(false);
  const [agreedError, setAgreedError] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [order, setOrder] = useState<PlacedOrder | null>(null);

  const errors = validateContact(data);

  useEffect(() => {
    titleRef.current?.focus();
  }, [step, order]);

  const setField = (field: ContactField, value: string) => {
    setData((current) => ({ ...current, [field]: value }));
  };

  const setPayment = (payment: Payment) => {
    setData((current) => ({ ...current, payment }));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setOrderError("");
    if (step === 1) {
      setTouched({ name: true, phone: true, email: true, address: true, city: true });
      if (Object.keys(errors).length === 0) {
        setStep(2);
      } else {
        const first = (["name", "phone", "email", "address", "city"] as const).find((key) => errors[key]);
        if (first) document.getElementById(`co-${first}`)?.focus();
      }
      return;
    }
    if (step === 2) {
      setStep(3);
      return;
    }
    if (!agreed) {
      setAgreedError(true);
      return;
    }
    placeOrder();
  };

  const placeOrder = () => {
    const now = new Date();
    const placed: PlacedOrder = {
      code: `BC-${String(now.getFullYear()).slice(-2)}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
      createdAt: now.toISOString(),
      lines,
      data,
      subtotal: totals.subtotal,
      shipping: totals.shipping,
      total: totals.total,
    };
    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      const existing = Array.isArray(parsed) ? parsed : [];
      localStorage.setItem(ORDERS_KEY, JSON.stringify([placed, ...existing]));
      setOrder(placed);
      clear();
    } catch {
      setOrderError(
        "Trình duyệt không cho phép lưu dữ liệu (chế độ riêng tư hoặc hết dung lượng).",
      );
    }
  };

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="checkout"
      aria-labelledby="checkout-title"
      onClose={onClose}
    >
      <div className="checkout__head">
        <Logo size="sm" />
        <span className="checkout__head-title">Thanh toán</span>
        <button type="button" className="icon-button" onClick={close} aria-label="Đóng thanh toán">
          <CloseIcon />
        </button>
      </div>

      <div className="checkout__body">
        {order ? (
          <div className="checkout-confirm">
            <span className="checkout-confirm__icon" aria-hidden="true">
              <CheckIcon />
            </span>
            <p className="eyebrow">Đơn đã ghi nhận</p>
            <h2 id="checkout-title" ref={titleRef} tabIndex={-1}>
              Cảm ơn, {order.data.name.split(" ").slice(-1)[0]}.
            </h2>
            <p className="checkout-confirm__meta">
              Mã đơn <strong>{order.code}</strong> · {formatVnd(order.total)} ·{" "}
              {PAYMENT_LABEL[order.data.payment]}
            </p>
            {order.data.payment === "bank" && (
              <p className="checkout-confirm__bank">
                Bản demo chưa có tài khoản ngân hàng thật. Khi kết nối thanh toán, số tài khoản và
                mã QR sẽ hiện ở đây.
              </p>
            )}
            <OrderSummary
              lines={order.lines}
              subtotal={order.subtotal}
              shipping={order.shipping}
              total={order.total}
              title="Đơn đã đặt"
            />
            <button type="button" className="btn" onClick={close}>
              Tiếp tục mua sắm
            </button>
            <p className="checkout-step__fine">
              Đơn được lưu cục bộ trên thiết bị này. Không có email xác nhận hay giao hàng thật được
              tạo.
            </p>
          </div>
        ) : lines.length === 0 ? (
          <div className="checkout-empty">
            <h2 id="checkout-title" ref={titleRef} tabIndex={-1}>
              Giỏ hàng đang trống.
            </h2>
            <p>Thêm một hộp BuildCo Tea trước khi thanh toán.</p>
            <button
              type="button"
              className="btn"
              onClick={() => {
                close();
                document.querySelector("#san-pham")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Xem sản phẩm
            </button>
          </div>
        ) : (
          <>
            <div className="checkout__intro">
              <h2 id="checkout-title" ref={titleRef} tabIndex={-1}>
                {step === 1 ? "Thông tin nhận hàng" : step === 2 ? "Giao hàng & thanh toán" : "Xác nhận đơn"}
              </h2>
              <ol className="checkout__progress" aria-label="Các bước thanh toán">
                {STEP_LABELS.map((label, index) => {
                  const number = (index + 1) as Step;
                  return (
                    <li
                      key={label}
                      className={number === step ? "is-current" : number < step ? "is-done" : ""}
                      aria-current={number === step ? "step" : undefined}
                    >
                      <span>{number < step ? <CheckIcon /> : `0${number}`}</span>
                      {label}
                    </li>
                  );
                })}
              </ol>
            </div>

            <form className="checkout__form" onSubmit={onSubmit} noValidate>
              {step === 1 && (
                <ContactStep
                  data={data}
                  errors={errors}
                  touched={touched}
                  onChange={setField}
                  onBlur={(field) => setTouched((current) => ({ ...current, [field]: true }))}
                />
              )}
              {step === 2 && (
                <DeliveryStep
                  data={data}
                  lines={lines}
                  subtotal={totals.subtotal}
                  shipping={totals.shipping}
                  total={totals.total}
                  onPayment={setPayment}
                  onBack={() => setStep(1)}
                />
              )}
              {step === 3 && (
                <ReviewStep
                  data={data}
                  lines={lines}
                  subtotal={totals.subtotal}
                  shipping={totals.shipping}
                  total={totals.total}
                  agreed={agreed}
                  onAgreed={(value) => {
                    setAgreed(value);
                    if (value) setAgreedError(false);
                  }}
                  agreedError={agreedError}
                  orderError={orderError}
                  onEdit={(target) => setStep(target)}
                  onBack={() => setStep(2)}
                />
              )}

              {step === 1 && (
                <div className="checkout-actions">
                  <button type="button" className="btn btn--ghost" onClick={close}>
                    Hủy
                  </button>
                  <button type="submit" className="btn">
                    Tiếp tục: giao hàng
                  </button>
                </div>
              )}
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}

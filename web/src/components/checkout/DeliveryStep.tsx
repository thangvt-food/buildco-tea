import type { CartLine } from "../../lib/pricing";
import { formatVnd } from "../../lib/pricing";
import { BankIcon, CheckIcon, TruckIcon, WalletIcon } from "../Icons";
import { OrderSummary } from "./OrderSummary";
import type { CheckoutData, Payment } from "./types";

type Props = {
  data: CheckoutData;
  lines: CartLine[];
  subtotal: number;
  shipping: number;
  total: number;
  onPayment: (payment: Payment) => void;
  onBack: () => void;
};

export function DeliveryStep({ data, lines, subtotal, shipping, total, onPayment, onBack }: Props) {
  return (
    <div className="checkout-step">
      <div className="checkout-step__head">
        <p>Tổng đã được chốt trước bước cuối. Không có phí ẩn.</p>
      </div>

      <div className="checkout-choice">
        <div className="checkout-choice__head">
          <TruckIcon />
          <div>
            <strong>Giao tiêu chuẩn</strong>
            <span>24–48 giờ nội thành TP.HCM · 2–5 ngày tỉnh thành khác</span>
          </div>
          <em>{shipping === 0 ? "Miễn phí" : formatVnd(shipping)}</em>
        </div>
        <p className="checkout-choice__note">
          <CheckIcon /> Đóng gói hộp kraft tái chế, stick màng nhôm chống ẩm.
        </p>
      </div>

      <fieldset className="pay-methods">
        <legend>Thanh toán</legend>
        <label className={data.payment === "cod" ? "is-selected" : ""}>
          <input
            type="radio"
            name="payment"
            value="cod"
            checked={data.payment === "cod"}
            onChange={() => onPayment("cod")}
          />
          <WalletIcon />
          <span>
            <strong>Thanh toán khi nhận hàng</strong>
            <em>Trả tiền cho nhân viên giao hàng. Không cần thẻ.</em>
          </span>
        </label>
        <label className={data.payment === "bank" ? "is-selected" : ""}>
          <input
            type="radio"
            name="payment"
            value="bank"
            checked={data.payment === "bank"}
            onChange={() => onPayment("bank")}
          />
          <BankIcon />
          <span>
            <strong>Chuyển khoản / VietQR</strong>
            <em>Số tài khoản và mã QR hiện sau khi đặt hàng.</em>
          </span>
        </label>
      </fieldset>

      <div className="checkout-pay-note">
        Bản demo không thu thập thông tin thẻ và không kết nối cổng thanh toán.
      </div>

      <OrderSummary lines={lines} subtotal={subtotal} shipping={shipping} total={total} title="Đơn của bạn" />

      <div className="checkout-actions">
        <button type="button" className="btn btn--ghost" onClick={onBack}>
          Quay lại
        </button>
        <button type="submit" className="btn">
          Xem lại đơn
        </button>
      </div>
    </div>
  );
}

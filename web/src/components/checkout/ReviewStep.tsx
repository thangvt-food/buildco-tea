import type { CartLine } from "../../lib/pricing";
import { formatVnd } from "../../lib/pricing";
import { OrderSummary } from "./OrderSummary";
import { PAYMENT_LABEL, type CheckoutData } from "./types";

type Props = {
  data: CheckoutData;
  lines: CartLine[];
  subtotal: number;
  shipping: number;
  total: number;
  agreed: boolean;
  onAgreed: (value: boolean) => void;
  agreedError: boolean;
  orderError: string;
  onEdit: (step: 1 | 2) => void;
  onBack: () => void;
};

export function ReviewStep({
  data,
  lines,
  subtotal,
  shipping,
  total,
  agreed,
  onAgreed,
  agreedError,
  orderError,
  onEdit,
  onBack,
}: Props) {
  return (
    <div className="checkout-step">
      <div className="checkout-step__head">
        <p>Kiểm tra một lần cuối trước khi đặt.</p>
      </div>

      <div className="review-blocks">
        <div className="review-block">
          <div className="review-block__head">
            <span className="mono">01 · Người nhận</span>
            <button type="button" className="link-arrow" onClick={() => onEdit(1)}>
              Sửa
            </button>
          </div>
          <p>
            <strong>{data.name}</strong> · {data.phone}
            {data.email && <> · {data.email}</>}
          </p>
          <p>
            {data.address}, {data.city}
          </p>
          {data.note && <p className="review-block__note">Ghi chú: {data.note}</p>}
        </div>

        <div className="review-block">
          <div className="review-block__head">
            <span className="mono">02 · Giao hàng &amp; thanh toán</span>
            <button type="button" className="link-arrow" onClick={() => onEdit(2)}>
              Sửa
            </button>
          </div>
          <p>
            Giao tiêu chuẩn 24–48h nội thành ·{" "}
            <strong>{shipping === 0 ? "Miễn phí" : formatVnd(shipping)}</strong>
          </p>
          <p>{PAYMENT_LABEL[data.payment]}</p>
        </div>
      </div>

      <OrderSummary lines={lines} subtotal={subtotal} shipping={shipping} total={total} title="Đơn của bạn" />

      <label className="agree">
        <input type="checkbox" checked={agreed} onChange={(event) => onAgreed(event.target.checked)} />
        <span>
          Tôi đồng ý với điều khoản đặt hàng và chính sách bảo mật của BuildCo Tea. Chi tiết ở
          chân trang.
        </span>
      </label>
      {agreedError && (
        <p className="field__error" role="alert">
          Đánh dấu đồng ý trước khi đặt hàng.
        </p>
      )}

      {orderError && (
        <div className="checkout-error" role="alert">
          <strong>Chưa lưu được đơn.</strong>
          <p>{orderError}</p>
          <p>Thử lại, hoặc kiểm tra chế độ riêng tư / dung lượng lưu trữ của trình duyệt.</p>
        </div>
      )}

      <div className="checkout-actions">
        <button type="button" className="btn btn--ghost" onClick={onBack}>
          Quay lại
        </button>
        <button type="submit" className="btn">
          Đặt hàng · {formatVnd(total)}
        </button>
      </div>
      <p className="checkout-step__fine">
        Bản demo: đơn được lưu trên thiết bị, không gửi tới đơn vị vận chuyển và không thanh toán thật.
      </p>
    </div>
  );
}

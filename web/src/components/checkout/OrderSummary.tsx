import { BRAND } from "../../data/catalog";
import type { CartLine } from "../../lib/pricing";
import { formatVnd, getUnitPrice } from "../../lib/pricing";

type Props = {
  lines: CartLine[];
  subtotal: number;
  shipping: number;
  total: number;
  title?: string;
};

export function OrderSummary({ lines, subtotal, shipping, total, title = "Tóm tắt đơn" }: Props) {
  const unit = getUnitPrice();

  return (
    <div className="order-summary">
      <h3>{title}</h3>
      <ul className="order-summary__lines">
        {lines.map((line) => (
          <li key={line.key}>
            <span className="order-summary__line-name">
              Hộp {BRAND.sticksPerBox} gói
              {line.subscription && <em>Giao định kỳ</em>}
              <span>× {line.qty}</span>
            </span>
            <span>{formatVnd(unit * line.qty)}</span>
          </li>
        ))}
      </ul>
      <dl className="order-summary__totals">
        <div>
          <dt>Tạm tính</dt>
          <dd>{formatVnd(subtotal)}</dd>
        </div>
        <div>
          <dt>Giao hàng</dt>
          <dd>{shipping === 0 ? "Miễn phí" : formatVnd(shipping)}</dd>
        </div>
        <div className="order-summary__grand">
          <dt>Tổng cộng</dt>
          <dd>{formatVnd(total)}</dd>
        </div>
      </dl>
      <p className="order-summary__note">Đã bao gồm VAT. Không phát sinh phí ở bước sau.</p>
    </div>
  );
}

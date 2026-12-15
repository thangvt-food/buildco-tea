import { formatVnd, getFreeShippingRemaining, getLinesSubtotal, FREE_SHIPPING_THRESHOLD } from "../../lib/pricing";
import type { CartLine } from "../../lib/pricing";
import { CheckIcon } from "../Icons";

export function FreeShippingBar({ lines, compact = false }: { lines: CartLine[]; compact?: boolean }) {
  if (lines.length === 0) return null;

  const remaining = getFreeShippingRemaining(lines);
  const subtotal = getLinesSubtotal(lines);
  const progress = Math.min(1, subtotal / FREE_SHIPPING_THRESHOLD);

  if (remaining === 0) {
    return (
      <div className={`ship-bar ship-bar--done${compact ? " ship-bar--compact" : ""}`}>
        <p>
          <CheckIcon className="ship-bar__icon" />
          Miễn phí giao hàng cho đơn này
        </p>
      </div>
    );
  }

  return (
    <div className={`ship-bar${compact ? " ship-bar--compact" : ""}`}>
      <p>
        Thêm <strong>{formatVnd(remaining)}</strong> để được miễn phí giao hàng
      </p>
      <div className="ship-bar__track" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <span className="ship-bar__meta">Miễn phí cho đơn từ {formatVnd(FREE_SHIPPING_THRESHOLD)}.</span>
    </div>
  );
}

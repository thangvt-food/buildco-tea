import { BRAND } from "../data/catalog";
import { useCart } from "../context/useCart";
import { useDialogOpen } from "../lib/useDialogOpen";
import { formatVnd, getUnitPrice } from "../lib/pricing";
import { CloseIcon, MinusIcon, PlusIcon, ShieldIcon } from "./Icons";
import { FreeShippingBar } from "./commerce/FreeShippingBar";

export function CartDrawer({ onCheckout }: { onCheckout: () => void }) {
  const { lines, totals, isOpen, close, setQty, remove } = useCart();
  const ref = useDialogOpen(isOpen);
  const unit = getUnitPrice();

  const startCheckout = () => {
    close();
    onCheckout();
  };

  return (
    <dialog
      ref={ref}
      className="cart"
      aria-labelledby="cart-title"
      onClose={close}
      onClick={(event) => {
        if (event.target === ref.current) ref.current?.close();
      }}
    >
      <div className="cart__head">
        <h2 id="cart-title">
          Giỏ hàng <span>{totals.itemCount}</span>
        </h2>
        <button type="button" className="icon-button" onClick={() => ref.current?.close()} aria-label="Đóng giỏ hàng">
          <CloseIcon />
        </button>
      </div>

      {lines.length === 0 ? (
        <div className="cart__empty">
          <div className="cart__empty-art" aria-hidden="true">
            <img src="/assets/img/product-stick.webp" alt="" width="456" height="969" />
          </div>
          <h3>Chưa có hộp nào.</h3>
          <p>Một hộp {BRAND.sticksPerBox} gói, đủ cho khoảng ba tuần tập.</p>
          <button
            type="button"
            className="btn"
            onClick={() => {
              ref.current?.close();
              document.querySelector("#san-pham")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Xem sản phẩm
          </button>
        </div>
      ) : (
        <>
          <ul className="cart__lines">
            {lines.map((line) => (
              <li className="cart-line" key={line.key}>
                <div className="cart-line__art" aria-hidden="true">
                  <img src="/assets/img/product-stick.webp" alt="" width="456" height="969" loading="lazy" />
                </div>
                <div className="cart-line__body">
                  <p className="cart-line__name">
                    Hộp {BRAND.sticksPerBox} gói
                    {line.subscription && <span className="chip chip--lime">Giao định kỳ</span>}
                  </p>
                  <p className="cart-line__meta">
                    {formatVnd(unit)}/hộp · {BRAND.sticksPerBox} gói × {BRAND.gramsPerStick} g
                  </p>
                  <div className="cart-line__controls">
                    <div className="qty">
                      <button
                        type="button"
                        onClick={() => setQty(line.key, line.qty - 1)}
                        aria-label="Giảm số lượng"
                      >
                        <MinusIcon />
                      </button>
                      <span aria-live="polite">{line.qty}</span>
                      <button
                        type="button"
                        onClick={() => setQty(line.key, line.qty + 1)}
                        aria-label="Tăng số lượng"
                      >
                        <PlusIcon />
                      </button>
                    </div>
                    <button type="button" className="cart-line__remove" onClick={() => remove(line.key)}>
                      Xóa
                    </button>
                  </div>
                  {line.subscription && (
                    <p className="cart-line__sub">Giao định kỳ mỗi tháng · hủy bất kỳ lúc nào</p>
                  )}
                </div>
                <strong className="cart-line__total">{formatVnd(unit * line.qty)}</strong>
              </li>
            ))}
          </ul>

          <div className="cart__footer">
            <FreeShippingBar lines={lines} />
            <dl className="cart__totals">
              <div>
                <dt>Tạm tính</dt>
                <dd>{formatVnd(totals.subtotal)}</dd>
              </div>
              <div>
                <dt>Giao hàng</dt>
                <dd>{totals.shipping === 0 ? "Miễn phí" : formatVnd(totals.shipping)}</dd>
              </div>
              <div className="cart__grand">
                <dt>Tổng cộng</dt>
                <dd>{formatVnd(totals.total)}</dd>
              </div>
            </dl>
            <button type="button" className="btn btn--lg btn--wide" onClick={startCheckout}>
              Tiến hành thanh toán
            </button>
            <p className="cart__reassure">
              <ShieldIcon /> Đổi trả 30 ngày nếu sản phẩm lỗi · Giao 24–48h nội thành · COD hoặc
              chuyển khoản
            </p>
          </div>
        </>
      )}
    </dialog>
  );
}

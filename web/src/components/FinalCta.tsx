import { ArrowRightIcon } from "./Icons";

export function FinalCta() {
  return (
    <section className="final on-ink" aria-labelledby="final-title">
      <div className="container final__inner">
        <div>
          <h2 id="final-title">
            Đặt hộp đầu tiên.
            <br />
            Giao trong 24–48 giờ.
          </h2>
          <div className="final__price">
            <strong>79.000đ</strong>
            <span>/hộp 15 gói · 5.267đ/gói</span>
          </div>
          <div className="final__actions">
            <a className="btn btn--lime btn--lg" href="#san-pham">
              Mua hộp đầu tiên <ArrowRightIcon />
            </a>
            <a className="btn btn--ghost btn--lg" href="#hop-tac">
              Hợp tác B2B
            </a>
          </div>
          <p className="final__meta">
            COD toàn quốc · Miễn phí giao từ 200.000đ · Đổi trả 30 ngày
          </p>
        </div>
        <div className="final__media" aria-hidden="true">
          <img
            src="/assets/img/product-set.webp"
            width="1110"
            height="806"
            alt=""
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

import { CheckIcon } from "./Icons";

const POINTS = [
  "1.000 mg L-citrulline chuẩn hóa mỗi gói 10 g",
  "Điện giải biển từ rong mơ nội địa",
  "Không đường tinh luyện — GI = 0",
];

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">Trà hòa tan bù khoáng &amp; citrulline</p>
          <h1 className="hero__title" id="hero-title">
            Bù khoáng giữa buổi tập. <span>Nhẹ bụng, không đường.</span>
          </h1>
          <p className="hero__sub">
            Một gói 10 g pha 350 ml nước lạnh: điện giải từ rong mơ, 1.000 mg L-citrulline từ cùi
            trắng dưa hấu và chất chống oxy hóa từ lá trà Việt.
          </p>
          <ul className="hero__list">
            {POINTS.map((point) => (
              <li key={point}>
                <CheckIcon />
                {point}
              </li>
            ))}
          </ul>
          <div className="hero__buy">
            <div className="hero__price">
              <strong>79.000đ</strong>
              <span>/hộp 15 gói</span>
            </div>
            <a className="btn btn--primary btn--lg" href="#san-pham">
              Mua ngay
            </a>
          </div>
          <p className="hero__trust">COD toàn quốc · Miễn phí giao từ 200.000đ · Đổi trả 30 ngày</p>
        </div>

        <div className="hero__media">
          <img
            src="/assets/img/product-set.webp"
            width="1110"
            height="806"
            alt="Hộp BuildCo Tea 15 gói và gói stick 10 g"
          />
          <span className="hero__badge hero__badge--a">
            <strong>1.000 mg</strong>
            L-citrulline
          </span>
          <span className="hero__badge hero__badge--b">
            <strong>GI = 0</strong>
            không đường
          </span>
        </div>
      </div>
    </section>
  );
}

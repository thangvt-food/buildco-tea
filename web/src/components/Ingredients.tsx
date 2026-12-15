import { FORMULA, INGREDIENTS } from "../data/catalog";

const PHOTOS: Record<string, string> = {
  tea: "/assets/img/tea.webp",
  melon: "/assets/img/watermelon.webp",
  seaweed: "/assets/img/seaweed.webp",
};

const ALTS: Record<string, string> = {
  tea: "Lá trà xanh tươi",
  melon: "Các lát dưa hấu",
  seaweed: "Rong biển nâu dưới nước",
};

const TONE: Record<string, string> = {
  melon: "var(--melon-deep)",
  sea: "var(--sea)",
  leaf: "var(--leaf-bright)",
  kraft: "var(--kraft)",
  paper: "#a9b7a6",
  lime: "var(--lime)",
};

export function Ingredients() {
  return (
    <section className="section ingredients" id="thanh-phan" aria-labelledby="ingredients-title">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Thành phần</p>
            <h2 id="ingredients-title">Ba nguyên liệu Việt trong một gói trà.</h2>
          </div>
          <p className="lead">
            Không phối trộn thô. Mỗi nguồn được trích ly riêng để lấy đúng hoạt chất, rồi vi nang
            hóa bằng sấy phun để giữ vị thanh và bảo vệ phân tử nhạy nhiệt.
          </p>
        </div>

        <div className="ingredient-grid">
          {INGREDIENTS.map((item) => (
            <article className="ingredient-card" key={item.id}>
              <div className="ingredient-card__media">
                <img
                  src={PHOTOS[item.id]}
                  alt={ALTS[item.id]}
                  width="1200"
                  height="900"
                  loading="lazy"
                />
                <p className="ingredient-card__stat">
                  <strong>{item.stat}</strong>
                  <span>{item.statLabel}</span>
                </p>
              </div>
              <div className="ingredient-card__body">
                <h3>{item.name}</h3>
                <p className="ingredient-card__latin">
                  <em>{item.latin}</em>
                  <span aria-hidden="true"> · </span>
                  {item.source}
                </p>
                <p className="ingredient-card__text">{item.body}</p>
                <p className="ingredient-card__cite">{item.citation}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="formula" id="cong-thuc">
          <div className="formula__head">
            <h3>Công thức mỗi gói 10 g</h3>
            <span>Sáu thành phần · vi nang hóa sấy phun · pha 350 ml</span>
          </div>
          <div className="formula__bar" role="img" aria-label="Tỷ lệ công thức: 36% cùi dưa hấu, 15% rong mơ, 15% trà xanh, 31,5% chất mang, 2,3% acid citric, 0,2–0,4% Stevia">
            {FORMULA.map((item) => (
              <span
                key={item.label}
                className="formula__seg"
                style={{ inlineSize: `${item.value}%`, background: TONE[item.tone] }}
              />
            ))}
          </div>
          <ul className="formula__legend">
            {FORMULA.map((item) => (
              <li className="formula__item" key={item.label}>
                <span className="formula__swatch" style={{ background: TONE[item.tone] }} aria-hidden="true" />
                <span>{item.label}</span>
                <strong>{item.display}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

import { USAGE } from "../data/catalog";

export function Usage() {
  return (
    <section className="section usage" id="cach-dung" aria-labelledby="usage-title">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Cách dùng</p>
            <h2 id="usage-title">Một gói, ba thời điểm.</h2>
          </div>
          <p className="lead">
            Một gói cho mỗi 350 ml nước. Dùng được trước, trong và sau buổi vận động, ở phòng tập
            hay ngoài trời.
          </p>
        </div>

        <div className="usage__grid">
          <figure className="usage__photo">
            <img
              src="/assets/img/runner.webp"
              alt="Vận động viên uống nước sau buổi chạy"
              width="1100"
              height="1466"
              loading="lazy"
            />
            <figcaption>
              Gói stick 10 g vừa túi quần, vừa ngăn phụ của bình nước. Pha tại chỗ, uống ngay.
            </figcaption>
          </figure>

          <div>
            <ol className="usage__steps">
              {USAGE.map((item, index) => (
                <li className="usage__step" key={item.title}>
                  <span className="usage__n">0{index + 1}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                    <span className="usage__tag">{item.tag}</span>
                  </div>
                </li>
              ))}
            </ol>
            <p className="usage__mix">
              <strong>Pha nhanh:</strong> 1 gói 10 g + khoảng 350 ml nước lạnh, lắc nhẹ. Không cần
              nước nóng, không cần đợi.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

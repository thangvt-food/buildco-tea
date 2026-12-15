import { LABEL_GAPS, SOURCES, SPECS } from "../data/catalog";
import { ChevronDownIcon } from "./Icons";

const STEPS = [
  {
    n: "01",
    title: "Trích ly riêng từng nguồn",
    body: "Trà xanh 80°C trong 25 phút; cùi dưa hấu chần 85°C rồi trích ly 60°C; rong mơ khử tanh bằng acid citric 0,5% và trích ly 75°C.",
  },
  {
    n: "02",
    title: "Cô đặc & vi nang hóa",
    body: "Cô đặc chân không 50–55°C lên 20–25 °Brix, phối trộn Maltodextrin DE 10–12 và Gum Arabic tỷ lệ 8:2, đồng hóa 10.000 vòng/phút.",
  },
  {
    n: "03",
    title: "Sấy phun & đóng gói",
    body: "Sấy phun khí vào 155–160°C, khí ra 80–85°C. Bột tan tức thì trong nước lạnh, đóng gói stick 10 g.",
  },
];

const STATS = [
  { value: "30 tấn/năm", label: "Phụ phẩm trà xanh được dùng lại" },
  { value: "360 tấn/năm", label: "Cùi trắng dưa hấu từ nhà máy trái cây" },
  { value: "21,6 tấn/năm", label: "Rong mơ nội địa từ biển miền Trung" },
  { value: "+15–20%", label: "Thu nhập thêm cho nông hộ và ngư dân" },
];

export function Process() {
  return (
    <section className="section process" id="quy-trinh" aria-labelledby="process-title">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Từ phụ phẩm Việt</p>
            <h2 id="process-title">Một gói trà, ba nguồn nguyên liệu được trả lại giá trị.</h2>
          </div>
          <p className="lead">
            Lá già, trà cám, cùi trắng dưa hấu và rong mơ thường bị bỏ đi. BuildCo Tea trích ly
            riêng từng nguồn, cô đặc chân không rồi vi nang hóa bằng sấy phun.
          </p>
        </div>

        <ol className="process__grid">
          {STEPS.map((step) => (
            <li className="process__step" key={step.n}>
              <span>{step.n}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="process__stats">
          {STATS.map((stat) => (
            <div className="process__stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>

        <details className="tech">
          <summary>
            Chi tiết kỹ thuật &amp; kiểm nghiệm
            <ChevronDownIcon />
          </summary>
          <div className="tech__body">
            <table className="tech__table">
              <caption className="visually-hidden">
                Bộ chỉ tiêu chất lượng và tiêu chuẩn kiểm soát thành phẩm BuildCo Tea
              </caption>
              <thead>
                <tr>
                  <th scope="col">Nhóm</th>
                  <th scope="col">Chỉ tiêu</th>
                  <th scope="col">Mức đạt</th>
                  <th scope="col">Phương pháp</th>
                </tr>
              </thead>
              <tbody>
                {SPECS.map((spec) => (
                  <tr key={spec.name}>
                    <td data-label="Nhóm">
                      <span className="chip chip--outline">{spec.group}</span>
                    </td>
                    <th scope="row">{spec.name}</th>
                    <td data-label="Mức đạt">{spec.target}</td>
                    <td data-label="Phương pháp">{spec.method}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="tech__gaps">
              <h4>Còn thiếu trước khi in nhãn thương mại</h4>
              <ul>
                {LABEL_GAPS.map((gap) => (
                  <li key={gap.field}>
                    <strong>
                      {gap.field} — {gap.status.toLowerCase()}.
                    </strong>{" "}
                    {gap.note}
                  </li>
                ))}
              </ul>
            </div>

            <details className="tech__sources">
              <summary>Tài liệu tham khảo</summary>
              <ol>
                {SOURCES.map((source) => (
                  <li key={source}>{source}</li>
                ))}
              </ol>
            </details>
          </div>
        </details>
      </div>
    </section>
  );
}

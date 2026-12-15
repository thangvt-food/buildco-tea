import { COMPARISON } from "../data/catalog";
import { ArrowRightIcon } from "./Icons";

export function Comparison() {
  const lastIndex = COMPARISON.columns.length - 1;

  return (
    <section className="section compare" id="so-sanh" aria-labelledby="compare-title">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">So sánh</p>
            <h2 id="compare-title">Khác gì nước bù khoáng và bột nhập khẩu?</h2>
          </div>
          <p className="lead">
            Nước bù khoáng đóng chai nhiều đường tinh luyện, thiếu hoạt chất phục hồi cơ. Bột thể
            thao nhập khẩu có hoạt chất nhưng giá cao và dùng chất tạo ngọt tổng hợp.
          </p>
        </div>

        <p className="compare__hint">
          Vuốt ngang để xem đủ ba cột <ArrowRightIcon />
        </p>

        <div
          className="compare__scroll"
          tabIndex={0}
          role="region"
          aria-label="Bảng so sánh BuildCo Tea với nước bù khoáng đóng chai và bột bổ sung thể thao nhập khẩu"
        >
          <table className="compare__table">
            <caption className="visually-hidden">
              So sánh BuildCo Tea với nước bù khoáng đóng chai và bột bổ sung thể thao nhập khẩu
            </caption>
            <thead>
              <tr>
                <th scope="col">Tiêu chí</th>
                {COMPARISON.columns.map((column, index) => (
                  <th key={column.name} scope="col" className={index === lastIndex ? "is-buildco" : ""}>
                    <span className="compare__flag">{column.note}</span>
                    {column.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON.rows.map((row) => (
                <tr key={row.criterion}>
                  <th scope="row">{row.criterion}</th>
                  {row.values.map((value, index) => (
                    <td key={index} className={index === lastIndex ? "is-buildco" : ""}>
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="compare__note">
          Bảng so sánh từ báo cáo đề tài FID 2026. BuildCo Tea niêm yết 79.000đ/hộp 15 gói
          (5.267đ/gói); giá đối tác B2B 58.000đ/hộp.
        </p>
      </div>
    </section>
  );
}

import { FAQS } from "../data/catalog";
import { ArrowRightIcon, ChevronDownIcon } from "./Icons";

export function Faq() {
  return (
    <section className="section faq" id="hoi-dap" aria-labelledby="faq-title">
      <div className="container faq__inner">
        <div className="faq__intro">
          <p className="eyebrow">Hỏi đáp</p>
          <h2 id="faq-title">Câu hỏi trước khi mua.</h2>
          <p className="lead">
            Những điều có thể kiểm chứng từ hồ sơ sản phẩm. Không có đánh giá khách hàng nào được
            viết sẵn ở đây.
          </p>
          <a className="link-arrow" href="#hop-tac">
            Vẫn còn câu hỏi? Liên hệ đội ngũ <ArrowRightIcon />
          </a>
        </div>

        <div className="faq__list">
          {FAQS.map((item, index) => (
            <details className="faq__item" name="buildco-faq" key={item.q} open={index === 0}>
              <summary>
                <span className="faq__q">{item.q}</span>
                <ChevronDownIcon className="faq__chevron" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

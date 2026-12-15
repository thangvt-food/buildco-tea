import { BoltIcon, DropIcon, FlaskIcon, LeafIcon } from "./Icons";

const ITEMS = [
  {
    icon: DropIcon,
    title: "Bù khoáng điện giải",
    body: "Na⁺ · K⁺ · Mg²⁺ · Ca²⁺ từ rong mơ nội địa.",
  },
  {
    icon: BoltIcon,
    title: "1.000 mg citrulline",
    body: "L-citrulline từ cùi trắng dưa hấu, chuẩn hóa mỗi gói 10 g.",
  },
  {
    icon: LeafIcon,
    title: "Không đường tinh luyện",
    body: "Ngọt từ cỏ ngọt Stevia, chỉ số đường huyết GI = 0.",
  },
  {
    icon: FlaskIcon,
    title: "Tan trong nước lạnh",
    body: "350 ml, không cần nước nóng, không cặn.",
  },
];

export function Benefits() {
  return (
    <section className="benefits" aria-label="Lợi ích sản phẩm">
      <div className="container benefits__grid">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <div className="benefits__item" key={item.title}>
              <span className="benefits__icon" aria-hidden="true">
                <Icon />
              </span>
              <strong>{item.title}</strong>
              <span>{item.body}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const ITEMS = [
  "1.000 mg L-citrulline",
  "Điện giải biển từ rong mơ",
  "GI = 0 · không đường tinh luyện",
  "Tan trong 350 ml nước lạnh",
  "Lá trà già · trà cám · trà vụn",
  "Cùi trắng dưa hấu",
  "Rong mơ nội địa",
  "Hộp 15 gói · 79.000đ",
];

export function SpecTicker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {[0, 1].map((copy) => (
          <div className="ticker__group" key={copy}>
            {ITEMS.map((item) => (
              <span className="ticker__item" key={`${copy}-${item}`}>
                <span className="ticker__star">❧</span>
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

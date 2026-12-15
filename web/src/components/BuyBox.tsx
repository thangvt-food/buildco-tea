import { useEffect, useRef, useState } from "react";
import { BRAND } from "../data/catalog";
import { useCart } from "../context/useCart";
import { useToast } from "./Toast";
import { formatVnd, getUnitPrice, makeLine, MAX_QTY } from "../lib/pricing";
import {
  ChevronDownIcon,
  CloseIcon,
  FlaskIcon,
  MinusIcon,
  PlusIcon,
  RecycleIcon,
  ShieldIcon,
  TruckIcon,
} from "./Icons";
import { FreeShippingBar } from "./commerce/FreeShippingBar";
import { StickyAddToCart } from "./commerce/StickyAddToCart";

type Media = {
  src: string;
  label: string;
  caption: string;
  alt: string;
  cover?: boolean;
};

const MEDIA: Media[] = [
  {
    src: "/assets/img/product-set.webp",
    label: "Bộ sản phẩm",
    caption: "Hộp 15 gói và gói stick 10 g",
    alt: "Hộp BuildCo Tea 150 g và một gói stick 10 g",
  },
  {
    src: "/assets/img/product-stick.webp",
    label: "Gói stick",
    caption: "Gói stick 10 g · pha 350 ml nước lạnh",
    alt: "Gói stick BuildCo Tea 10 g",
  },
  {
    src: "/assets/img/product-box.webp",
    label: "Hộp 150 g",
    caption: "Hộp 15 gói × 10 g · 150 g",
    alt: "Hộp BuildCo Tea 15 gói",
  },
  {
    src: "/assets/img/brew.webp",
    label: "Ly trà",
    caption: "Ly trà pha sẵn · 350 ml nước lạnh",
    alt: "Ly trà xanh đá pha từ BuildCo Tea",
    cover: true,
  },
];

export function BuyBox() {
  const [qty, setQty] = useState(1);
  const [subscription, setSubscription] = useState(false);
  const [mediaIndex, setMediaIndex] = useState(0);
  const [stickyVisible, setStickyVisible] = useState(false);
  const addRef = useRef<HTMLButtonElement>(null);
  const lightboxRef = useRef<HTMLDialogElement>(null);
  const { add, open, lines } = useCart();
  const { notify } = useToast();

  const unit = getUnitPrice();
  const total = unit * qty;
  const perStick = Math.round(unit / BRAND.sticksPerBox);
  const media = MEDIA[mediaIndex];

  useEffect(() => {
    const element = addRef.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setStickyVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const handleAdd = () => {
    add(subscription, qty);
    notify(`Đã thêm ${qty} hộp vào giỏ.`);
    open();
  };

  return (
    <section className="section buy-section" id="san-pham" aria-labelledby="buy-title">
      <div className="container">
        <div className="buy-layout">
          <div className="gallery">
            <button
              type="button"
              className="gallery__stage"
              onClick={() => lightboxRef.current?.showModal()}
              aria-label={`Phóng to: ${media.caption}`}
            >
              <span className="gallery__badge">Lô thử nghiệm · ĐH Nông Lâm TP.HCM</span>
              <span className="gallery__main">
                <img
                  className={`gallery__img${media.cover ? " is-cover" : ""}`}
                  src={media.src}
                  alt={media.alt}
                  width="900"
                  height="900"
                />
              </span>
              <span className="gallery__caption">
                {media.caption}
                <span className="gallery__zoom">Phóng to ↗</span>
              </span>
            </button>
            <div className="gallery__thumbs" role="group" aria-label="Chọn hình sản phẩm">
              {MEDIA.map((item, index) => (
                <button
                  type="button"
                  key={item.src}
                  className={`gallery__thumb${index === mediaIndex ? " is-active" : ""}`}
                  onClick={() => setMediaIndex(index)}
                  aria-pressed={index === mediaIndex}
                >
                  <span className={`gallery__thumb-img${item.cover ? " is-cover" : ""}`} aria-hidden="true">
                    <img src={item.src} alt="" width="200" height="200" loading="lazy" />
                  </span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="buy-panel">
            <p className="buy-panel__kicker">
              Hộp {BRAND.sticksPerBox} gói × {BRAND.gramsPerStick} g · {BRAND.gramsPerBox} g
              <span className="buy-panel__stock">Còn hàng</span>
            </p>
            <h2 className="buy-panel__name" id="buy-title">
              {BRAND.productName}
            </h2>
            <p className="buy-panel__claim">
              Bù khoáng điện giải và 1.000 mg L-citrulline cho buổi tập. Không đường tinh luyện,
              không ngọt gắt, tan ngay trong nước lạnh.
            </p>
            <p className="buy-panel__proof">
              <FlaskIcon />
              Chỉ tiêu theo TCVN 3215-79 · QCVN 8-2 &amp; 8-3:2012/BYT · L-citrulline đo bằng HPLC
            </p>

            <p className="buy-panel__price" aria-live="polite">
              <strong>{formatVnd(total)}</strong>
              <span className="buy-panel__price-meta">
                {formatVnd(perStick)}/gói · {qty * BRAND.sticksPerBox} gói
              </span>
            </p>

            <fieldset className="purchase-mode">
              <legend className="visually-hidden">Hình thức mua</legend>
              <label className={!subscription ? "is-selected" : ""}>
                <input
                  type="radio"
                  name="purchase-mode"
                  checked={!subscription}
                  onChange={() => setSubscription(false)}
                />
                <span>Mua một lần</span>
              </label>
              <label className={subscription ? "is-selected" : ""}>
                <input
                  type="radio"
                  name="purchase-mode"
                  checked={subscription}
                  onChange={() => setSubscription(true)}
                />
                <span>Giao định kỳ</span>
              </label>
            </fieldset>
            {subscription && (
              <p className="purchase-mode__note">
                Giao định kỳ mỗi tháng · cùng giá niêm yết · hủy bất kỳ lúc nào.
              </p>
            )}

            <div className="qty-picker">
              <span className="qty-picker__label" id="buy-qty-label">
                Số hộp
              </span>
              <div className="qty" role="group" aria-labelledby="buy-qty-label">
                <button
                  type="button"
                  onClick={() => setQty((value) => Math.max(1, value - 1))}
                  disabled={qty <= 1}
                  aria-label="Giảm số hộp"
                >
                  <MinusIcon />
                </button>
                <span aria-live="polite">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((value) => Math.min(MAX_QTY, value + 1))}
                  disabled={qty >= MAX_QTY}
                  aria-label="Tăng số hộp"
                >
                  <PlusIcon />
                </button>
              </div>
              <span className="qty-picker__meta">{formatVnd(unit)}/hộp</span>
            </div>

            <FreeShippingBar lines={[...lines, makeLine(subscription, qty)]} compact />

            <button
              type="button"
              ref={addRef}
              className="btn btn--primary btn--lg btn--wide buy-panel__add"
              onClick={handleAdd}
            >
              Thêm vào giỏ — {formatVnd(total)}
            </button>

            <p className="buy-panel__reassure">
              Kiểm tra hàng khi nhận · Đổi trả 30 ngày nếu lỗi · COD hoặc chuyển khoản
            </p>

            <div className="buy-panel__facts">
              <span>
                <TruckIcon /> Giao 24–48h nội thành
              </span>
              <span>
                <ShieldIcon /> Thanh toán khi nhận hàng
              </span>
              <span>
                <RecycleIcon /> Tái chế phụ phẩm
              </span>
            </div>

            <details className="buy-panel__details">
              <summary>
                Thành phần
                <ChevronDownIcon />
              </summary>
              <div className="buy-panel__details-body">
                <p>
                  Bột chiết xuất cùi trắng dưa hấu chuẩn hóa L-citrulline (36%), bột chiết xuất rong
                  mơ nội địa (15%), bột chiết xuất phụ phẩm trà xanh (15%), Maltodextrin DE 10–12
                  &amp; Gum Arabic tỷ lệ 8:2 (31,5%), acid citric (2,3%), chiết xuất cỏ ngọt Stevia
                  Reb A 98% (0,2–0,4%).
                </p>
              </div>
            </details>

            <details className="buy-panel__details">
              <summary>
                Cách dùng &amp; bảo quản
                <ChevronDownIcon />
              </summary>
              <div className="buy-panel__details-body">
                <p>
                  Hòa tan 1 gói 10 g vào khoảng 350 ml nước lạnh, lắc nhẹ. Dùng trước và trong khi
                  tập, hoặc trong vòng 30 phút sau khi vận động.
                </p>
                <p className="mono">
                  Bảo quản nơi khô mát, tránh ánh sáng trực tiếp. Dùng trong ngày sau khi mở gói.
                </p>
              </div>
            </details>

            <details className="buy-panel__details">
              <summary>
                Giao hàng &amp; đổi trả
                <ChevronDownIcon />
              </summary>
              <div className="buy-panel__details-body">
                <p>
                  Giao 24–48 giờ tại nội thành TP.HCM, 2–5 ngày các tỉnh. Phí giao 30.000đ, miễn
                  phí từ 200.000đ. Đổi trả trong 30 ngày nếu sản phẩm lỗi hoặc chưa mở gói.
                </p>
              </div>
            </details>
          </div>
        </div>
      </div>

      <StickyAddToCart
        visible={stickyVisible}
        label="Thêm vào giỏ"
        total={formatVnd(total)}
        onAdd={handleAdd}
      />

      <dialog ref={lightboxRef} className="lightbox" aria-label="Hình sản phẩm phóng to" onClick={(event) => {
        if (event.target === lightboxRef.current) lightboxRef.current?.close();
      }}>
        <div className="lightbox__head">
          <span className="mono">{media.caption}</span>
          <button
            type="button"
            className="icon-button"
            onClick={() => lightboxRef.current?.close()}
            aria-label="Đóng hình phóng to"
          >
            <CloseIcon />
          </button>
        </div>
        <div className="lightbox__stage">
          <img src={media.src} alt={media.alt} />
        </div>
      </dialog>
    </section>
  );
}

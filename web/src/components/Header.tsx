import { useEffect, useRef, useState } from "react";
import { useCart } from "../context/useCart";
import { CartIcon, CloseIcon, MenuIcon } from "./Icons";
import { Logo } from "./Logo";

const NAV = [
  { href: "#san-pham", label: "Sản phẩm" },
  { href: "#thanh-phan", label: "Thành phần" },
  { href: "#cach-dung", label: "Cách dùng" },
  { href: "#ung-dung", label: "Ứng dụng" },
  { href: "#so-sanh", label: "So sánh" },
  { href: "#hoi-dap", label: "Hỏi đáp" },
];

export function Header() {
  const { totals, open } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => menuRef.current?.close();

  return (
    <>
      <div className="announce">
        <div className="container announce__inner">
          <span>Miễn phí giao từ 200.000đ</span>
          <span className="announce__dot" aria-hidden="true" />
          <span>Đổi trả 30 ngày</span>
          <span className="announce__dot" aria-hidden="true" />
          <span>Hộp 15 gói · 79.000đ</span>
        </div>
      </div>
      <header className={`header${scrolled ? " is-scrolled" : ""}`}>
        <div className="container header__inner">
          <a className="header__brand" href="#top" aria-label="BuildCo Tea — về đầu trang">
            <Logo />
          </a>
          <nav className="header__nav" aria-label="Điều hướng chính">
            {NAV.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header__actions">
            <a className="header__b2b" href="#hop-tac">
              Hợp tác B2B
            </a>
            <button
              type="button"
              className="cart-button"
              onClick={open}
              aria-haspopup="dialog"
              aria-label={`Mở giỏ hàng, ${totals.itemCount} sản phẩm`}
            >
              <CartIcon />
              <span className="cart-button__label">Giỏ hàng</span>
              <span className="cart-button__count" aria-hidden="true">
                {totals.itemCount}
              </span>
            </button>
            <button
              type="button"
              className="header__menu"
              onClick={() => menuRef.current?.showModal()}
              aria-label="Mở menu"
              aria-haspopup="dialog"
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <dialog ref={menuRef} className="menu-sheet" aria-label="Menu" onClick={(event) => {
        if (event.target === menuRef.current) menuRef.current?.close();
      }}>
        <div className="menu-sheet__head">
          <Logo size="sm" tone="paper" />
          <button type="button" className="icon-button" onClick={closeMenu} aria-label="Đóng menu">
            <CloseIcon />
          </button>
        </div>
        <nav className="menu-sheet__nav" aria-label="Menu di động">
          {NAV.map((item, index) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              <span className="menu-sheet__index">0{index + 1}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--lime btn--wide" href="#san-pham" onClick={closeMenu}>
          Mua hộp đầu tiên · 79.000đ
        </a>
        <p className="menu-sheet__meta">
          Trà hòa tan bù khoáng &amp; Citrulline · hộp 15 gói × 10 g
          <br />
          Sản phẩm thử nghiệm từ đề tài FID 2026.
        </p>
      </dialog>
    </>
  );
}

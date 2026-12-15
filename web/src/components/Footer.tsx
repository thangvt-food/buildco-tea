import { useState } from "react";
import type { PolicyKey } from "../data/policies";
import { Logo } from "./Logo";
import { PolicyDialog } from "./PolicyDialog";

const PRODUCT_LINKS = [
  { href: "#san-pham", label: "Sản phẩm" },
  { href: "#thanh-phan", label: "Thành phần" },
  { href: "#cach-dung", label: "Cách dùng" },
  { href: "#so-sanh", label: "So sánh" },
];

const SUPPORT_LINKS = [
  { href: "#hoi-dap", label: "Hỏi đáp" },
  { href: "#hop-tac", label: "Hợp tác B2B" },
  { href: "#quy-trinh", label: "Quy trình" },
  { href: "#san-pham", label: "Đặt hàng" },
];

const POLICY_LINKS: { key: PolicyKey; label: string }[] = [
  { key: "shipping", label: "Giao hàng" },
  { key: "returns", label: "Đổi trả" },
  { key: "privacy", label: "Bảo mật" },
  { key: "terms", label: "Điều khoản" },
];

export function Footer() {
  const [policy, setPolicy] = useState<PolicyKey | null>(null);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo size="lg" />
            <p>
              Trà hòa tan bù khoáng &amp; citrulline từ phụ phẩm trà xanh, cùi trắng dưa hấu và rong
              mơ nội địa.
            </p>
            <p className="footer__origin">
              Xưởng Thực hành Chế biến Thực phẩm
              <br />
              Trường Đại học Nông Lâm TP. Hồ Chí Minh
            </p>
          </div>

          <div className="footer__cols">
            <nav aria-label="Sản phẩm">
              <h3>Sản phẩm</h3>
              <ul>
                {PRODUCT_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Hỗ trợ">
              <h3>Hỗ trợ</h3>
              <ul>
                {SUPPORT_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h3>Liên hệ</h3>
              <ul>
                <li>
                  <a href="mailto:hello@buildco.example">hello@buildco.example</a>
                </li>
                <li>
                  <span>Hotline demo · 1900 0000</span>
                </li>
                <li>
                  <span>TP. Hồ Chí Minh, Việt Nam</span>
                </li>
              </ul>
              <p className="footer__channels">Website · Shopee Mall · TikTok Shop</p>
            </div>
          </div>
        </div>

        <div className="footer__policy">
          <span>Chính sách</span>
          {POLICY_LINKS.map((item) => (
            <button type="button" key={item.key} onClick={() => setPolicy(item.key)}>
              {item.label}
            </button>
          ))}
        </div>

        <div className="footer__legal">
          <p>© 2026 BuildCo Tea. Website dựng từ báo cáo đề tài FID 2026.</p>
          <p>
            Thực phẩm bổ sung, không phải thuốc và không thay thế chế độ ăn cân bằng. Bản demo:
            đơn hàng và thông tin liên hệ được lưu cục bộ trên thiết bị.
          </p>
        </div>

        <p className="footer__wordmark" aria-hidden="true">
          BUILDCO TEA
        </p>
      </div>
      <PolicyDialog policy={policy} onClose={() => setPolicy(null)} />
    </footer>
  );
}

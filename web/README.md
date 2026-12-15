# BuildCo Tea — website

Website thương mại một sản phẩm cho **BuildCo Tea** — trà hòa tan bù khoáng & citrulline từ phụ phẩm trà xanh (lá già, trà cám, trà vụn, cành), cùi trắng dưa hấu và rong mơ nội địa (Sargassum spp.).

Giao diện theo phong cách **storefront FMCG sạch**: nền trắng, ảnh sản phẩm và ảnh đời sống, giá và CTA rõ, trang gồm 11 khối bán hàng. Toàn bộ nội dung sản phẩm lấy từ báo cáo FID 2026 (bản trích: [`docs/source/BuildCoTea.md`](./docs/source/BuildCoTea.md)); file `BuildCoTea.docx` gốc không nằm trong repo.

## Chạy

```bash
cd web
pnpm install
pnpm dev        # http://localhost:5173
pnpm build      # typecheck + build ra dist/
pnpm preview    # xem bản build
```

Yêu cầu: Node 20.19+ hoặc 22.12+ và pnpm. Stack: React 19, Vite 8, TypeScript 7.

## Cấu trúc

```
src/
  App.tsx                 # 11 khối: hero → lợi ích → mua → thành phần → cách dùng → ứng dụng → so sánh → quy trình → B2B → FAQ → CTA
  data/catalog.ts         # nội dung từ docx: công thức, bảng so sánh, chỉ tiêu, FAQ
  data/policies.ts        # chính sách giao hàng/đổi trả/bảo mật/điều khoản
  lib/pricing.ts          # nguồn duy nhất cho giá, ship, free-shipping
  context/                # giỏ hàng (localStorage)
  components/
    Header.tsx            # announce, nav, giỏ hàng, menu sheet
    Hero.tsx              # tiêu đề + bộ 3 lợi ích + giá + ảnh sản phẩm
    Benefits.tsx          # dải 4 lợi ích
    BuyBox.tsx            # gallery 4 ảnh + panel mua hàng
    Ingredients.tsx       # 3 card nguyên liệu có ảnh + thanh công thức
    Usage.tsx             # ảnh lifestyle + 3 thời điểm dùng
    AppMate.tsx           # khối BCT Mate: mock màn liều dùng + 3 sự thật về app
    Comparison.tsx        # bảng so sánh Bảng 2.1
    Process.tsx           # 3 bước + số liệu tuần hoàn + accordion kỹ thuật
    PartnerForm.tsx       # form hợp tác B2B
    Faq.tsx / FinalCta.tsx / Footer.tsx
    commerce/             # freeship bar, sticky bar
    checkout/             # 3 bước thanh toán + summary
  styles/                 # tokens → base → layout → commerce → checkout
public/assets/img/
  product-set / product-box / product-stick   # cắt từ ảnh bao bì trong docx
  brew / runner / watermelon / tea / seaweed  # ảnh Pexels
  pack-set.webp                               # og:image
scripts/                  # verify layout/flows/details + contrast
DESIGN_SYSTEM.md          # hệ thống thiết kế hiện tại
```

## App Android (BCT Mate)

Source app Android nằm ở thư mục gốc của repo này (`app/`, Gradle), bản viết lại độc lập là `bct-mate` thì ở repo riêng. Web và app chia sẻ nội dung sản phẩm nhưng build tách biệt.

## Định vị

Trang nói với ba phân khúc trong báo cáo, theo đúng thứ tự ưu tiên: người tập luyện 3–5 buổi/tuần; người tập cường độ cao và sức bền; tổ chức và cộng đồng thể thao (B2B).

## Logic thương mại

- Giá niêm yết: **79.000đ/hộp 15 gói × 10 g (150 g)**, tương đương 5.267đ/gói — theo mục 5.3 và ảnh bao bì trong docx.
- Giá đối tác B2B: **58.000đ/hộp** (3.867đ/gói), nhận qua form hợp tác.
- Mua theo số hộp (1–20). Không có giảm giá theo số lượng, bộ thử hay ưu đãi đăng ký vì báo cáo không nêu.
- Giao định kỳ mỗi tháng: cùng giá niêm yết, hủy bất kỳ lúc nào.
- Giao hàng: 30.000đ, miễn phí từ 200.000đ (cấu hình demo; báo cáo không nêu phí giao).
- Thanh toán demo: COD và chuyển khoản/VietQR; không thu dữ liệu thẻ.
- Mọi phép tính giá/ship nằm trong `src/lib/pricing.ts`.
- Không có đánh giá sao, số người đang xem, countdown hay “chỉ còn X”.

## Hình ảnh

- **Ảnh sản phẩm** (`product-set`, `product-box`, `product-stick`): cắt và phóng từ ảnh bao bì 15 gói / 150 g trong `.docx`, nền trắng, WebP.
- **Ảnh đời sống & nguyên liệu** từ Pexels (giấy phép Pexels, dùng thương mại miễn phí):
  - Ly trà — Photo by Sóc Năng Động (Pexels 33526960)
  - Người chạy uống nước — Photo by Andres Ayrton (Pexels 6551469)
  - Dưa hấu — Photo by Tamanna Rumee (Pexels 8755166)
  - Lá trà — Photo by Quang Nguyen Vinh (Pexels 6870854)
  - Rong biển — Photo by Kindel Media (Pexels 8849620)
- Ảnh có logo bên thứ ba (áo đấu giải, nhà tài trợ) đã bị loại để tránh ngụ ý chứng thực.
- Ảnh AI chưa dùng trong bản này vì ImageGen bị chặn trong phiên; không thay chữ trên bao bì bằng ảnh AI.
- Video 6 giây của bản editorial cũ đã được gỡ khỏi trang và khỏi `public/`.

## Kiểm tra

Với một server tĩnh đang chạy trên `dist/` (ví dụ `python3 -m http.server 4191 --directory dist`):

```bash
URL=http://localhost:4191 pnpm verify:layout   # layout, overflow, clipping ở 4 viewport
URL=http://localhost:4191 pnpm verify:flows    # 24 kiểm tra luồng mua/thanh toán
URL=http://localhost:4191 pnpm verify:details  # 15 kiểm tra FAQ, form, dialog, bảng mobile
pnpm check:contrast                            # WCAG contrast
```

Kết quả hiện tại: layout pass ở 1440×900, 1280×800, 768×900, 375×700; 24/24 flow checks, 15/15 detail checks; toàn bộ cặp màu đạt AA.

## Deploy

**Đang chạy tại:** [https://buildco-tea.aczaao12.workers.dev](https://buildco-tea.aczaao12.workers.dev)

```bash
pnpm deploy        # build + wrangler deploy
```

- Xem thử Worker ở máy: `pnpm preview:cf`
- Nếu CLI hỏi chọn account: `CLOUDFLARE_ACCOUNT_ID=<account-id> pnpm deploy`
- Nếu cần đăng nhập lại: `pnpm exec wrangler login`

## Ghi chú nội dung

- Số liệu, công thức, quy trình và bảng lấy từ báo cáo FID 2026; chỗ báo cáo tự mâu thuẫn (sơ đồ quy trình vs. thuyết minh; 40.506đ vs. 40.221đ giá thành) thì dùng thuyết minh mục 4.3 và Bảng 5.3.
- Trang bán hàng rút gọn: các chương thị trường, tài chính và câu chuyện đầy đủ không còn hiển thị; dữ liệu vẫn nằm trong `src/data/catalog.ts` để dùng lại khi cần.
- Những chỉ số báo cáo chưa đo (khoáng mg, caffeine mg, hạn dùng, hồ sơ công bố) được ghi rõ trong mục “Chi tiết kỹ thuật & kiểm nghiệm”.
- `docs/source/BuildCoTea.md` là bản trích của một lần sửa trước đó; nguồn đúng là file `.docx`.

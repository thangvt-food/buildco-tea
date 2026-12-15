export type PolicyKey = "shipping" | "returns" | "privacy" | "terms";

export const POLICIES: Record<PolicyKey, { title: string; intro: string; body: string[] }> = {
  shipping: {
    title: "Giao hàng",
    intro: "Giao tiêu chuẩn toàn quốc, đóng gói bằng hộp giấy kraft.",
    body: [
      "Phí giao hàng tiêu chuẩn 30.000đ. Miễn phí cho đơn từ 200.000đ.",
      "Nội thành TP.HCM: 24–48 giờ. Các tỉnh thành khác: 2–5 ngày làm việc.",
      "Đơn hàng được xác nhận qua điện thoại hoặc email trước khi giao. Thanh toán khi nhận hàng (COD) hoặc chuyển khoản.",
      "Sản phẩm được bảo quản nơi khô mát, tránh ánh sáng trực tiếp trong suốt quá trình vận chuyển.",
    ],
  },
  returns: {
    title: "Đổi trả",
    intro: "30 ngày kể từ ngày nhận hàng.",
    body: [
      "Đổi hoặc hoàn tiền nếu sản phẩm lỗi, hư hỏng do vận chuyển, hoặc chưa mở gói.",
      "Gói stick đã mở không được đổi trả vì lý do an toàn thực phẩm, trừ khi có lỗi chất lượng.",
      "Liên hệ hello@buildco.example kèm mã đơn và ảnh sản phẩm. Phản hồi trong 2 ngày làm việc.",
      "Chi phí vận chuyển đổi trả do lỗi sản phẩm được BuildCo chi trả.",
    ],
  },
  privacy: {
    title: "Bảo mật",
    intro: "Website minh họa này không gửi dữ liệu cá nhân tới máy chủ nào.",
    body: [
      "Giỏ hàng, thông tin liên hệ và đơn hàng được lưu bằng localStorage ngay trên thiết bị của bạn.",
      "Không có cookie theo dõi, không có mã quảng cáo, không có dữ liệu phân tích được thu thập.",
      "Xóa dữ liệu bằng cách xóa lịch sử trình duyệt hoặc dùng chế độ riêng tư.",
      "Khi kết nối cổng thanh toán thật, chính sách này phải được cập nhật theo quy định hiện hành.",
    ],
  },
  terms: {
    title: "Điều khoản",
    intro: "Trang thương mại minh họa cho một sản phẩm thử nghiệm.",
    body: [
      "BuildCo Tea là thực phẩm bổ sung, không phải thuốc và không dùng để chẩn đoán, điều trị hay phòng bệnh.",
      "Thông tin khoa học, quy trình và số liệu kinh doanh trên trang lấy từ báo cáo đề tài FID 2026; tài liệu tham khảo được ghi rõ ở mục Chất lượng.",
      "Hình ảnh sản phẩm là minh họa vector do website dựng; bao bì thật có thể khác.",
      "Giá hiển thị đã bao gồm VAT. Các đơn hàng trên bản demo không được gửi tới đơn vị vận chuyển hay cổng thanh toán.",
    ],
  },
};

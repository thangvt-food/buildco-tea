export const BRAND = {
  name: "BuildCo Tea",
  productName: "Trà hòa tan bù khoáng & Citrulline BuildCo Tea",
  shortClaim: "Trà hòa tan bù khoáng & Citrulline",
  boxPrice: 79_000,
  b2bPrice: 58_000,
  sticksPerBox: 15,
  gramsPerStick: 10,
  gramsPerBox: 150,
  servingMl: 350,
  citrullineMg: 1_000,
  gi: 0,
} as const;

/* ── Chương 1 · Bối cảnh ─────────────────────────────────────────────── */

export const STORY_STATS = [
  { value: "136.952", unit: "tấn", label: "Chè xuất khẩu năm 2025" },
  { value: "≈ 238", unit: "triệu USD", label: "Kim ngạch xuất khẩu chè" },
  { value: "1.737", unit: "USD/tấn", label: "Giá xuất khẩu bình quân" },
] as const;

export const STORY_POINTS = [
  {
    title: "Phần nguyên liệu chưa được dùng tới",
    body: "Sau mỗi vụ thu hái và mỗi mẻ chế biến, lá già, cành chè, trà cám và trà vụn vẫn thường bị xem là phần thừa. Chúng có polyphenol, catechin và caffeine — chỉ là chưa được phân loại, đánh giá thành phần và chế biến đúng cách.",
  },
  {
    title: "Người trẻ vận động cần một thứ khác",
    body: "Nhóm tập luyện 3–5 buổi mỗi tuần quan tâm tới sự tiện lợi, thành phần và giá trị dinh dưỡng của đồ uống. Trà Việt có nguyên liệu và giá trị văn hóa, nhưng ngoài trà pha, trà túi lọc và trà đóng chai thì gần như chưa có dòng sản phẩm nào đi cùng họ.",
  },
  {
    title: "Đổi mới từ công thức, không chỉ từ bao bì",
    body: "BuildCo Tea lấy trà Việt làm nền, kết hợp phụ phẩm nông nghiệp và tài nguyên biển bản địa để tạo ra một dòng trà hòa tan có giá trị gia tăng. Mục tiêu là mở rộng cách dùng cây chè, không thay thế trà truyền thống.",
  },
] as const;

/* ── Chương 1.3 & 3.3 · Nguyên liệu và công thức ─────────────────────── */

export const INGREDIENTS = [
  {
    id: "tea",
    index: "01",
    name: "Phụ phẩm trà xanh",
    latin: "Camellia sinensis",
    source: "Bảo Lộc (Lâm Đồng) · Thái Nguyên",
    stat: "EGCG",
    statLabel: "polyphenol · L-theanine",
    share: "15%",
    body: "Lá trà trưởng thành có tỷ lệ EGCG và caffeine thấp hơn búp non, nhưng lại giàu tổng polyphenol, flavonoid và các dẫn xuất chống oxy hóa ổn định hơn khi trích ly và chế biến. Vị trà đằm, ít gắt, dễ phối trong công thức đồ uống hòa tan.",
    citation: "Báo cáo FID 2026 · mục 1.3 và Bảng 4.1",
  },
  {
    id: "melon",
    index: "02",
    name: "Cùi trắng dưa hấu",
    latin: "Citrullus lanatus",
    source: "TP.HCM · Tiền Giang · Long An",
    stat: "1.000 mg",
    statLabel: "L-citrulline mỗi gói",
    share: "36%",
    body: "Phần cùi trắng dưới vỏ thường bị bỏ đi ở các cơ sở ép nước và trái cây cắt sẵn. Rimando và Perkins-Veazie xác định citrulline có mặt trong vỏ dưa hấu, hàm lượng thay đổi theo giống và theo cách tính trên khối lượng tươi hay khô. L-citrulline là tiền chất của nitric oxide, hỗ trợ giãn mạch và giảm cảm giác mỏi cơ.",
    citation: "Rimando & Perkins-Veazie, 2005 · Pérez-Guisado & Jakeman, 2010",
  },
  {
    id: "seaweed",
    index: "03",
    name: "Rong mơ nội địa",
    latin: "Sargassum spp.",
    source: "Khánh Hòa · Ninh Thuận · Bình Định · Phú Yên",
    stat: "4 ion",
    statLabel: "Na⁺ · K⁺ · Mg²⁺ · Ca²⁺",
    share: "15%",
    body: "Rong nâu thuộc nhóm tài nguyên biển bản địa, được chọn để nghiên cứu bổ sung khoáng chất và polysaccharide. Thành phần biến động theo loài, mùa vụ và vùng thu hái, nên nguyên liệu phải được định danh, phân tích khoáng và kiểm soát iod, kim loại nặng trước khi ứng dụng.",
    citation: "Báo cáo FID 2026 · mục 1.3, 4.1 · QCVN 8-2:2011/BYT",
  },
] as const;

export const FORMULA = [
  {
    label: "Bột chiết xuất cùi trắng dưa hấu",
    value: 36,
    display: "36,0%",
    tone: "melon",
    role: "Hoạt chất phục hồi cơ: cung cấp L-citrulline tự nhiên, thúc đẩy tổng hợp NO, giảm đau mỏi cơ",
  },
  {
    label: "Bột chiết xuất rong mơ nội địa",
    value: 15,
    display: "15,0%",
    tone: "sea",
    role: "Bù khoáng điện giải: hệ ion biển Na⁺, K⁺, Mg²⁺, Ca²⁺ và Fucoidan tự nhiên",
  },
  {
    label: "Bột chiết xuất phụ phẩm trà xanh",
    value: 15,
    display: "15,0%",
    tone: "leaf",
    role: "Chống oxy hóa và nền vị: EGCG, L-theanine thư giãn êm dịu, caffeine thấp",
  },
  {
    label: "Maltodextrin DE 10–12 & Gum Arabic (8:2)",
    value: 31.5,
    display: "31,5%",
    tone: "kraft",
    role: "Vật liệu bao vi nang: bảo vệ hoạt chất nhạy nhiệt, khử mùi tanh rong mơ, chống vón",
  },
  {
    label: "Acid citric khan (E330)",
    value: 2.3,
    display: "2,3%",
    tone: "paper",
    role: "Điều vị chua thanh, ổn định pH dịch pha 3,8–4,2",
  },
  {
    label: "Chiết xuất cỏ ngọt Stevia (Reb A 98%)",
    value: 0.2,
    display: "0,2–0,4%",
    tone: "lime",
    role: "Tạo ngọt không calo từ thực vật, chỉ số đường huyết GI = 0",
  },
] as const;

export const FORMULA_CONTROLS = [
  { value: "pH 3,8–4,2", label: "Dịch pha ổn định ở vùng chua thanh" },
  { value: "≥ 98%", label: "Độ hòa tan trong nước lạnh 20°C" },
  { value: "GI = 0", label: "Ngọt từ cỏ ngọt, không đường tinh luyện" },
] as const;

/* ── Chương 3.2 · Tình huống sử dụng ─────────────────────────────────── */

export const USAGE = [
  {
    title: "Trước & trong buổi tập",
    tag: "1 gói · 350 ml",
    body: "Bù nước, bổ sung khoáng điện giải từ rong mơ và L-citrulline tự nhiên hỗ trợ giãn mạch. Duy trì hiệu suất mà không ngọt gắt, không đầy bụng.",
  },
  {
    title: "Sau khi vận động",
    tag: "Trong 30 phút",
    body: "Bù dịch nhanh và giảm cảm giác mỏi cơ nhờ L-citrulline kết hợp chất chống oxy hóa từ trà xanh.",
  },
  {
    title: "Phòng tập, sân chơi, ngoài trời",
    tag: "Mang theo được",
    body: "Gói stick 10 g nhỏ gọn, tan trong khoảng 350 ml nước lạnh. Hợp cho buổi tập cá nhân lẫn sinh hoạt ở phòng tập, sân thể thao và hoạt động ngoài trời.",
  },
] as const;

/* ── Chương 2 · Thị trường và khoảng trống ───────────────────────────── */

export const MARKET_TRENDS = [
  {
    value: "6,8%",
    label: "Tăng trưởng nước giải khát Việt Nam",
    period: "2026–2031",
    source: "Ken Research, 2025",
  },
  {
    value: "10,9%",
    label: "Tăng trưởng đồ uống thể thao & năng lượng",
    period: "2026–2033",
    source: "Grand View Research, 2026",
  },
  {
    value: "12,5%",
    label: "Tăng trưởng kênh phân phối trực tuyến",
    period: "2026–2033",
    source: "Grand View Research, 2026",
  },
] as const;

/** Bảng 2.1 — so sánh với hai phân khúc đồ uống thể thao hiện hữu. */
export const COMPARISON = {
  columns: [
    { name: "Nước bù khoáng đóng chai", note: "Pocari Sweat, Revive…" },
    { name: "Bột bổ sung thể thao nhập khẩu", note: "BCAA · Pre-workout" },
    { name: "BuildCo Tea", note: "Sản phẩm này" },
  ],
  rows: [
    {
      criterion: "Nguyên liệu & nguồn gốc",
      values: [
        "Khoáng vô cơ tổng hợp, đường mía/HFCS, hương liệu nhân tạo",
        "Acid amin tổng hợp hóa học, caffeine liều cao, phẩm màu",
        "100% chiết xuất từ trà Việt, cùi dưa hấu và rong mơ nội địa",
      ],
    },
    {
      criterion: "Đường & chỉ số GI",
      values: [
        "Cao: 15–25 g đường mỗi chai 500 ml, chỉ số đường huyết cao",
        "Không đường nhưng dùng chất tạo ngọt nhân tạo (Sucralose, Ace-K)",
        "Không đường tinh luyện, ngọt tự nhiên từ cỏ ngọt Stevia (GI = 0)",
      ],
    },
    {
      criterion: "Hỗ trợ phục hồi cơ bắp",
      values: [
        "Không có, chỉ bù nước và ion điện giải cơ bản",
        "Có: BCAA, Citrulline malate tổng hợp",
        "L-citrulline tự nhiên từ cùi dưa hấu và EGCG từ trà Việt",
      ],
    },
    {
      criterion: "Tính tiện lợi & giá bán lẻ",
      values: [
        "Chai 500 ml cồng kềnh khi vận động; 10.000–15.000đ/chai",
        "Gói hoặc hũ bột nhưng giá rất cao: 25.000–45.000đ mỗi lần dùng",
        "Gói stick 10 g nhỏ gọn, tan trong nước lạnh; 5.267đ/gói",
      ],
    },
    {
      criterion: "Tác động môi trường",
      values: [
        "Phát sinh lượng lớn rác thải chai nhựa PET dùng một lần",
        "Phụ thuộc nhập khẩu, phát thải carbon vận chuyển cao",
        "Kinh tế tuần hoàn: tái chế phụ phẩm nông – thủy sản Việt Nam",
      ],
    },
  ],
} as const;

/* ── Chương 2.1 · Khách hàng mục tiêu ────────────────────────────────── */

export const AUDIENCES = [
  {
    id: "active",
    title: "Người tập luyện thể thao",
    tag: "B2C cốt lõi · 3–5 buổi/tuần",
    body: "Chạy bộ, tập gym, đạp xe, cầu lông, pickleball. Theo đuổi lối sống năng động, quan tâm vóc dáng và sức khỏe lâu dài nên chủ động tránh đường tinh luyện, hương liệu nhân tạo; ưu tiên sản phẩm nguồn gốc tự nhiên, tiện lợi mang theo.",
  },
  {
    id: "endurance",
    title: "Người tập cường độ cao & sức bền",
    tag: "Half · Full Marathon · Trail · Triathlon",
    body: "Hiểu rõ nhu cầu bù điện giải và cơ chế giãn mạch của L-citrulline. Cần gói bột nhỏ gọn, tan nhanh trong nước lạnh để tiếp nạp ngay trên đường chạy hoặc ngay sau buổi tập.",
  },
  {
    id: "b2b",
    title: "Tổ chức & cộng đồng thể thao",
    tag: "B2B · 58.000đ/hộp",
    body: "Chuỗi phòng tập gym, yoga, cụm sân pickleball, sân cầu lông, câu lạc bộ chạy bộ và ban tổ chức giải đấu phong trào. Cần nguồn thức uống bù khoáng chuẩn khoa học, dễ pha chế, chi phí hợp lý.",
  },
] as const;

/* ── Chương 4.1 · Chuỗi cung ứng ─────────────────────────────────────── */

export const SUPPLY = [
  {
    name: "Phụ phẩm trà xanh",
    detail: "Lá già, trà cám, trà vụn, cành trà",
    source: "Nhà máy chế biến chè tại Bảo Lộc (Lâm Đồng) và Thái Nguyên, tận dụng nguồn trà cám, trà vụn, cành sau sàng phân loại và lá già",
    requirement: "Độ ẩm < 10%, sạch tạp chất cơ học, không nấm mốc, không tồn dư thuốc bảo vệ thực vật theo quy định",
  },
  {
    name: "Cùi trắng dưa hấu tươi",
    detail: "Citrullus lanatus",
    source: "Công ty trái cây cắt tươi, nhà máy trái cây đông lạnh xuất khẩu, cơ sở ép nước công nghiệp và bếp ăn tập thể tại TP.HCM, Tiền Giang, Long An",
    requirement: "Cùi trắng tươi giòn đã tách vỏ xanh và ruột đỏ, không úng thối, bảo quản lạnh 4–6°C và chế biến trong vòng 24 giờ",
  },
  {
    name: "Rong mơ nội địa khô",
    detail: "Sargassum spp.",
    source: "Hợp tác xã khai thác và nuôi trồng rong biển tại vùng biển Khánh Hòa, Ninh Thuận, Bình Định, Phú Yên",
    requirement: "Độ ẩm < 12%, sạch cát và vỏ ốc, đạt giới hạn kim loại nặng theo QCVN 8-2:2011/BYT",
  },
  {
    name: "Chất mang & phụ gia",
    detail: "Maltodextrin, Gum Arabic, Stevia, Acid citric",
    source: "Nhà cung cấp nguyên liệu thực phẩm đạt chuẩn ISO 22000 / FSSC 22000",
    requirement: "Độ tinh khiết chuẩn thực phẩm (FCC), nằm trong danh mục cho phép theo Thông tư 24/2019/TT-BYT",
  },
] as const;

/* ── Chương 4.2 & 4.3 · Quy trình và thuyết minh kỹ thuật ───────────── */

export const PROCESS_LANES = [
  {
    id: "tea",
    name: "Phụ phẩm trà xanh",
    steps: ["Rửa sạch", "Chiết xuất 80°C · 25 phút · tỷ lệ 1:15", "Lọc"],
  },
  {
    id: "melon",
    name: "Cùi trắng dưa hấu",
    steps: [
      "Rửa sạch, loại muối",
      "Chần 85°C · 3 phút",
      "Nghiền",
      "Chiết xuất 60°C · 45 phút · tỷ lệ 1:3",
      "Lọc",
    ],
  },
  {
    id: "seaweed",
    name: "Rong mơ nội địa",
    steps: [
      "Ngâm acid citric 0,5% · 10 phút",
      "Rửa sạch",
      "Chiết xuất 75°C · 45 phút · tỷ lệ 1:20",
      "Lọc",
    ],
  },
] as const;

export const PROCESS_MERGE = [
  "Cô đặc chân không 50–55°C lên 20–25 °Brix",
  "Phối trộn Maltodextrin, Gum Arabic, Acid citric · tổng chất khô 25%",
  "Đồng hóa 10.000 vòng/phút · 10 phút",
  "Sấy phun · khí vào 155–160°C, khí ra 80–85°C",
  "Làm nguội, đóng gói",
] as const;

export type ProcessNote = {
  title: string;
  body: string;
  citation?: string;
};

export const PROCESS_NOTES: ProcessNote[] = [
  {
    title: "Chần nhiệt ẩm & trích ly nước ấm cùi dưa hấu",
    body: "Chần nhanh ở 85°C trong 3 phút giúp vô hoạt enzyme polyphenol oxidase, chống sẫm màu và phá vỡ cấu trúc màng tế bào. Sau khi nghiền, dịch được trích ly bằng nước ấm 60°C trong 45 phút, tỷ lệ 1:3, có khuấy trộn cơ học. L-citrulline phân cực và tan tốt trong nước nên thu hồi triệt để mà không cần thiết bị trích ly phức tạp.",
  },
  {
    title: "Khử mùi tanh & trích ly khoáng từ rong mơ",
    body: "Rong mơ khô được ngâm rửa trong dung dịch acid citric 0,5% trong 10 phút để trung hòa các hợp chất amin bay hơi và aldehyde gây mùi tanh đặc trưng của tảo nâu, sau đó rửa sạch lại bằng nước. Trích ly ở 75°C trong 45 phút, tỷ lệ 1:20, giúp hòa tan tối đa các ion điện giải và Fucoidan.",
  },
  {
    title: "Trích ly tổ hợp phụ phẩm trà xanh",
    body: "Lá già, trà cám, trà vụn và cành trà được trích ly ở 80°C trong 25 phút, tỷ lệ 1:15. Nhiệt độ này lấy hiệu quả EGCG chống oxy hóa và L-theanine ngọt hậu, đồng thời hạn chế hòa tan tannin cao phân tử gây vị chát gắt.",
  },
  {
    title: "Cô đặc chân không & vi nang hóa sấy phun",
    body: "Ba dịch chiết được cô đặc chân không ở nhiệt độ thấp 50–55°C lên 20–25 °Brix, phối trộn với hệ chất mang Maltodextrin DE 10–12 và Gum Arabic tỷ lệ 8:2, đồng hóa ở 10.000 vòng/phút rồi sấy phun. Lớp màng vi nang bao bọc các hợp chất mùi bay hơi của rong mơ, bảo vệ L-citrulline khỏi oxy hóa và tạo bột trà tan tức thì trong nước lạnh.",
    citation: "Mahdavi và cộng sự, 2014",
  },
];

/* ── Chương 4.4 · Chỉ tiêu chất lượng ────────────────────────────────── */

export const SPEC_KEYS = [
  { value: "1.000", unit: "mg L-citrulline", label: "Chuẩn hóa trong mỗi gói 10 g" },
  { value: "GI = 0", unit: "Stevia", label: "Không đường tinh luyện" },
  { value: "≥ 98%", unit: "độ hòa tan", label: "Trong nước lạnh 20°C" },
  { value: "≤ 4,5%", unit: "độ ẩm", label: "Của bột thành phẩm" },
] as const;

/** Bảng 4.2 — chỉ tiêu chất lượng thành phẩm. */
export const SPECS = [
  {
    group: "Cảm quan",
    name: "Trạng thái, màu sắc, mùi, vị sau pha (10 g/350 ml)",
    target:
      "Bột khô tơi mịn, xanh ngà đồng nhất; nước pha xanh vàng sáng trong, thơm dịu trà xanh, vị chua ngọt thanh, hoàn toàn không tanh",
    method: "TCVN 3215-79",
  },
  {
    group: "Hóa lý",
    name: "Độ ẩm bột thành phẩm",
    target: "≤ 4,5%",
    method: "AOAC 925.10",
  },
  {
    group: "Hóa lý",
    name: "Độ hòa tan trong nước lạnh (20°C)",
    target: "≥ 98,0% (tan hoàn toàn)",
    method: "—",
  },
  {
    group: "Hoạt chất",
    name: "Hàm lượng L-citrulline tự nhiên",
    target: "≥ 1.000 mg / gói 10 g",
    method: "HPLC",
  },
  {
    group: "An toàn",
    name: "Vi sinh vật & kim loại nặng",
    target: "Đạt giới hạn cho phép đối với thực phẩm bột hòa tan",
    method: "QCVN 8-3:2012/BYT · QCVN 8-2:2011/BYT",
  },
] as const;

/**
 * Những gì báo cáo chưa đo. Trang ghi rõ thay vì điền số ước lượng.
 */
export const LABEL_GAPS = [
  {
    field: "Natri · Kali · Magie (mg/gói)",
    status: "Chưa có",
    note: "Báo cáo nêu hệ ion điện giải từ rong mơ nhưng chưa định lượng từng khoáng. Cần đo bằng ICP-OES hoặc AOAC 985.01 trước khi in bảng dinh dưỡng.",
  },
  {
    field: "Caffeine (mg/gói)",
    status: "Chưa có",
    note: "Lá trà già ít caffeine hơn búp non nhưng chưa có số đo. Người nhạy caffeine nên tránh uống buổi tối cho tới khi có phiếu kiểm nghiệm.",
  },
  {
    field: "Hạn dùng",
    status: "Chưa có",
    note: "Báo cáo chưa nêu thời hạn sử dụng. Con số này phải lấy từ kết quả theo dõi độ ổn định của lô thương mại.",
  },
  {
    field: "Hồ sơ tự công bố",
    status: "Chưa nộp",
    note: "Chưa nộp hồ sơ công bố tại cơ quan có thẩm quyền, nên trang này không dùng claim sức khỏe trong quảng cáo.",
  },
] as const;

export const SOURCES = [
  "Bộ Y tế (2011). QCVN 8-2:2011/BYT — Quy chuẩn kỹ thuật quốc gia đối với giới hạn ô nhiễm kim loại nặng trong thực phẩm.",
  "Bộ Y tế (2012). QCVN 8-3:2012/BYT — Quy chuẩn kỹ thuật quốc gia đối với ô nhiễm vi sinh vật trong thực phẩm.",
  "Bộ Y tế (2019). Thông tư số 24/2019/TT-BYT quy định về quản lý và sử dụng phụ gia thực phẩm.",
  "Mahdavi, S. A., Jafari, S. M., Ghorbani, M., & Assadpoor, E. (2014). Spray-drying microencapsulation of anthocyanins by natural biopolymers: A review. Drying Technology, 32(5), 509–518.",
  "Pérez-Guisado, J., & Jakeman, P. M. (2010). Citrulline malate enhances athletic anaerobic performance and relieves muscle soreness. Journal of Strength and Conditioning Research, 24(5), 1215–1222.",
  "Rimando, A. M., & Perkins-Veazie, P. M. (2005). Determination of citrulline in watermelon rind. Journal of Chromatography A, 1078(1–2), 196–200.",
  "Taboada, M. C., Millán, R., & Míguez, M. I. (2013). Evaluation of marine algae Undaria pinnatifida and Porphyra purpurea as a food supplement. Journal of the Science of Food and Agriculture, 93(8), 1863–1868.",
  "Grand View Research (2026). Vietnam Sports & Energy Drinks Market Size, Share & Trends Analysis Report (2026–2033).",
  "Ken Research (2025). Vietnam Soft Drinks Market Outlook (2026–2031).",
] as const;

/* ── Chương 5 · Kinh doanh ───────────────────────────────────────────── */

export const CHANNELS = [
  {
    share: "40%",
    name: "Bán lẻ trực tiếp B2C",
    body: "Shopee Mall, TikTok Shop và website với gói giao định kỳ hằng tháng. Giá lẻ 79.000đ/hộp.",
  },
  {
    share: "60%",
    name: "Đối tác thể thao B2B",
    body: "Quầy dinh dưỡng của các chuỗi phòng gym, cụm sân pickleball, sân cầu lông và các giải chạy marathon. Giá sỉ 58.000đ/hộp.",
  },
] as const;

export const IMC_STEPS = [
  {
    title: "Giáo dục thị trường",
    body: "Chuỗi video ngắn trên TikTok và Reels về khoa học giãn mạch của L-citrulline và câu chuyện nâng cấp phụ phẩm trà Việt.",
  },
  {
    title: "Dùng thử tại chỗ",
    body: "Trạm tiếp nước dùng thử miễn phí tại các giải chạy phong trào và phòng tập lớn.",
  },
  {
    title: "Giữ khách & tái chế",
    body: "Chương trình tích điểm đổi bình lắc thể thao và thu gom vỏ hộp tái chế.",
  },
] as const;

/** Bảng 5.3 — chỉ tiêu tài chính ở công suất 20.000 hộp/tháng. */
export const FINANCIALS = [
  { label: "Doanh thu kênh bán lẻ B2C", value: "632.000.000 đ/tháng", basis: "8.000 hộp × 79.000đ/hộp" },
  { label: "Doanh thu kênh bán sỉ B2B", value: "696.000.000 đ/tháng", basis: "12.000 hộp × 58.000đ/hộp" },
  { label: "Tổng doanh thu", value: "1.328.000.000 đ/tháng", basis: "Giá bán bình quân 66.400đ/hộp" },
  { label: "Tổng chi phí hoạt động", value: "804.422.000 đ/tháng", basis: "Giá thành toàn bộ 40.221đ/hộp (2.681đ/gói)" },
  { label: "Lợi nhuận gộp", value: "733.578.000 đ/tháng", basis: "Biên lợi nhuận gộp 55,2%" },
  { label: "Lợi nhuận trước thuế", value: "523.578.000 đ/tháng", basis: "Doanh thu trừ tổng chi phí hoạt động" },
  { label: "Lợi nhuận ròng sau thuế", value: "414.862.400 đ/tháng", basis: "Thuế thu nhập doanh nghiệp 20% · biên ròng 31,5%" },
  { label: "Sản lượng hòa vốn", value: "5.725 hộp/tháng", basis: "Khoảng 28,6% công suất" },
  { label: "Doanh thu hòa vốn", value: "380.140.000 đ/tháng", basis: "5.770 hộp × 66.400đ/hộp" },
  { label: "Tổng vốn đầu tư ban đầu", value: "2.000.000.000 đ", basis: "1,5 tỷ thiết bị xưởng + 350 triệu vốn lưu động + 150 triệu R&D và ra mắt" },
  { label: "Thời gian hoàn vốn", value: "4,8 tháng", basis: "Khi vận hành ổn định ở 100% công suất" },
] as const;

/** Bảng 5.1 — biến phí sản xuất hằng tháng. */
export const VARIABLE_COSTS = [
  { item: "Phụ phẩm trà xanh", calc: "2.500 kg × 22.000đ/kg", total: "55.000.000", perBox: "2.750" },
  { item: "Cùi trắng dưa hấu", calc: "30.000 kg × 3.500đ/kg", total: "105.000.000", perBox: "5.250" },
  { item: "Rong mơ nội địa khô", calc: "1.800 kg × 35.000đ/kg", total: "63.000.000", perBox: "3.150" },
  {
    item: "Chất mang vi nang & phụ gia",
    calc: "756 kg Maltodextrin + 189 kg Gum Arabic + 36 kg Stevia + 69 kg Acid citric",
    total: "106.422.000",
    perBox: "5.321",
  },
  { item: "Năng lượng sản xuất", calc: "Điện và nhiệt vận hành dây chuyền", total: "55.000.000", perBox: "2.750" },
  { item: "Bao bì đóng gói", calc: "300.000 gói stick + 20.000 hộp kraft", total: "144.000.000", perBox: "7.200" },
  { item: "Nhân công trực tiếp", calc: "6 công nhân vận hành × 11.000.000đ", total: "66.000.000", perBox: "3.300" },
] as const;

/** Bảng 5.2 — định phí hằng tháng. */
export const FIXED_COSTS = [
  { item: "Sản xuất chung: điện nước sinh hoạt, bảo dưỡng thiết bị", value: "22.000.000", share: "10,48%" },
  { item: "Lương khối quản lý, R&D và kiểm soát chất lượng", value: "85.000.000", share: "40,48%" },
  { item: "Khấu hao máy móc và cải tạo xưởng (1,5 tỷ / 60 tháng)", value: "25.000.000", share: "11,90%" },
  { item: "Bán hàng và marketing cố định", value: "45.000.000", share: "21,43%" },
  { item: "Quản lý doanh nghiệp: mặt bằng, pháp lý, kiểm nghiệm", value: "33.000.000", share: "15,71%" },
] as const;

/* ── Chương 5.3 · Tác động kinh tế tuần hoàn ─────────────────────────── */

export const IMPACT_FLOWS = [
  { name: "Cùi trắng dưa hấu", origin: "TP.HCM · Tiền Giang · Long An", mass: "30 tấn/tháng", value: 30 },
  { name: "Phụ phẩm trà xanh", origin: "Bảo Lộc · Thái Nguyên", mass: "2,5 tấn/tháng", value: 2.5 },
  { name: "Rong mơ nội địa", origin: "Khánh Hòa · Ninh Thuận · Bình Định · Phú Yên", mass: "1,8 tấn/tháng", value: 1.8 },
] as const;

export const IMPACT_LEDGER = [
  { label: "Thu nhập thêm cho nông hộ và ngư dân", value: "+15–20%", note: "Người trồng chè và ngư dân khai thác rong mơ" },
  { label: "Chất thải hữu cơ đưa lại vào chuỗi giá trị", value: "411,6 tấn/năm", note: "30 tấn trà + 360 tấn cùi dưa hấu + 21,6 tấn rong mơ" },
  { label: "Quy mô vận hành", value: "20.000 hộp/tháng", note: "300.000 gói stick 10 g, tương đương 3.000 kg bột thành phẩm" },
] as const;

/* ── Hỏi đáp ─────────────────────────────────────────────────────────── */

export const FAQS = [
  {
    q: "BuildCo Tea là gì?",
    a: "Là trà hòa tan bù khoáng và citrulline, đóng thành gói stick 10 g, pha với khoảng 350 ml nước lạnh. Nguyên liệu gồm phụ phẩm trà xanh (lá già, trà cám, trà vụn, cành), cùi trắng dưa hấu và rong mơ nội địa, được trích ly riêng từng nguồn rồi vi nang hóa bằng sấy phun.",
  },
  {
    q: "L-citrulline là gì và vì sao lấy từ cùi dưa hấu?",
    a: "L-citrulline là tiền chất của nitric oxide, hợp chất giúp giãn mạch. Rimando và Perkins-Veazie (2005) xác định citrulline có mặt trong phần vỏ dưa hấu; hàm lượng thay đổi theo giống và theo cách tính trên khối lượng tươi hay khô. BuildCo Tea chuẩn hóa bột chiết xuất cùi trắng để mỗi gói 10 g có ít nhất 1.000 mg L-citrulline.",
  },
  {
    q: "Vị có tanh vì rong mơ không?",
    a: "Không. Rong mơ được ngâm rửa trong acid citric 0,5% trong 10 phút để trung hòa amin bay hơi và aldehyde gây mùi tanh, sau đó vi nang hóa bằng sấy phun với Maltodextrin và Gum Arabic. Mô tả cảm quan trong báo cáo: bột xanh ngà, nước pha xanh vàng sáng trong, thơm dịu trà xanh, vị chua ngọt thanh, hoàn toàn không tanh.",
  },
  {
    q: "Có đường không?",
    a: "Không đường tinh luyện. Vị ngọt đến từ chiết xuất cỏ ngọt Stevia (Reb A 98%), chỉ số đường huyết GI = 0.",
  },
  {
    q: "Nên uống lúc nào?",
    a: "Trước và trong khi tập luyện hoặc thi đấu sức bền; sau vận động để bù dịch nhanh và giảm cảm giác mỏi cơ; hoặc trong sinh hoạt hằng ngày ở phòng tập, sân thể thao và hoạt động ngoài trời.",
  },
  {
    q: "Sản phẩm thay được gel năng lượng không?",
    a: "Không. BuildCo Tea gần như không có carbohydrate nên không phải nguồn năng lượng. Buổi tập kéo dài vẫn cần gel, chuối hoặc thanh năng lượng; BuildCo Tea lo phần bù khoáng và hoạt chất.",
  },
  {
    q: "Ai không nên dùng?",
    a: "Người bệnh thận, người đang hạn chế kali hoặc natri, huyết áp thấp, người đang dùng thuốc huyết áp hay thuốc tim mạch và phụ nữ mang thai nên hỏi bác sĩ trước khi dùng. Dưới 15 tuổi không khuyến nghị. Đây là thực phẩm bổ sung, không phải thuốc.",
  },
  {
    q: "Sản phẩm đã kiểm nghiệm và công bố chưa?",
    a: "Bộ chỉ tiêu chất lượng đã được xây dựng theo TCVN 3215-79, AOAC 925.10, HPLC và QCVN 8-2, 8-3:2012/BYT. Hồ sơ tự công bố chưa nộp nên trang này không dùng claim sức khỏe. Những chỉ số chưa đo được ghi rõ ở mục Chất lượng.",
  },
  {
    q: "Một hộp có bao nhiêu gói, giá bao nhiêu?",
    a: "Hộp 15 gói × 10 g, khối lượng tịnh 150 g. Giá lẻ 79.000đ/hộp, tương đương 5.267đ/gói. Giá đối tác B2B 58.000đ/hộp.",
  },
  {
    q: "Giao hàng và đổi trả thế nào?",
    a: "Giao 24–48 giờ tại nội thành TP.HCM, 2–5 ngày ở các tỉnh. Phí giao 30.000đ, miễn phí cho đơn từ 200.000đ. Thanh toán khi nhận hàng hoặc chuyển khoản. Đổi trả trong 30 ngày nếu sản phẩm lỗi.",
  },
  {
    q: "Mua sỉ cho phòng tập, câu lạc bộ hoặc giải đấu thì sao?",
    a: "Giá đối tác 58.000đ/hộp, tương đương 3.867đ/gói. Để lại thông tin ở mục Hợp tác để nhận bảng giá và chính sách trưng bày tại quầy dinh dưỡng.",
  },
] as const;

/* ── Chương 3.4 · Định hướng thương mại hóa ──────────────────────────── */

/* ── Chương 3.4 · Ứng dụng BCT Mate ──────────────────────────────────── */

export const APP_MATE = {
  eyebrow: "Ứng dụng",
  title: "BCT Mate — buổi tập tự tính liều bù khoáng",
  lead: "Ứng dụng Android tiếng Việt đi kèm sản phẩm: chọn buổi tập, tập theo động tác có hình và hướng dẫn dịch sẵn, app tính số gói và thời điểm uống cho đúng buổi đó.",
  facts: [
    {
      title: "211 động tác, hướng dẫn tiếng Việt",
      body: "Tuyển từ thư viện 1.324 động tác theo nhóm cơ và hoàn cảnh tập ở Việt Nam: ở nhà không dụng cụ, phòng gym, sân cầu lông – pickleball, chạy ngoài trời.",
    },
    {
      title: "Tính theo buổi, không theo cảm giác",
      body: "Thời lượng, cường độ cảm nhận, cân nặng, nhiệt độ và mức đổ mồ hôi quyết định số gói, lượng nước và lịch uống trước – trong – sau buổi.",
    },
    {
      title: "Không mạng, không tài khoản",
      body: "Toàn bộ nội dung nằm trong file cài. Dùng được ở giải chạy hoặc sân tập không sóng; dữ liệu chỉ nằm trên máy bạn.",
    },
  ],
  plan: {
    label: "Một buổi 45 phút ngoài trời",
    sticks: "2 gói",
    tea: "700 ml trà",
    water: "+ 50 ml nước lọc",
    sweat: "Ước mất ~600 ml mồ hôi",
    timeline: [
      { when: "Trước buổi 15 phút", what: "1 gói + 350 ml nước" },
      { when: "Trong 30 phút sau buổi", what: "1 gói + 350 ml nước" },
    ],
  },
  note: "Bản thử nghiệm cài trực tiếp trên Android, chưa phát hành qua CH Play. Khoáng chất và caffeine mỗi gói chưa được kiểm nghiệm công bố nên app chỉ nêu dải tham khảo, không nêu hàm lượng.",
} as const;

export const COMMERCIALIZATION = [
  { label: "Bao bì", value: "Hộp 15 gói × 10 g, khối lượng tịnh 150 g, gói stick 10 g" },
  { label: "Bộ nhận diện", value: "Logo BuildCo Tea: Build (xây dựng) · Co (cơ bắp) · Tea (trà)" },
  { label: "Website", value: "Trang giới thiệu sản phẩm và đặt hàng trực tiếp" },
  { label: "Ứng dụng", value: "App BCT Mate dành riêng cho khách hàng trải nghiệm sản phẩm" },
] as const;

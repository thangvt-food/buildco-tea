import { useState, type FormEvent } from "react";

const STORAGE_KEY = "buildco.leads.v1";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^0\d{9}$/;

type Lead = { name: string; org: string; contact: string };
type LeadField = keyof Lead;

const EMPTY: Lead = { name: "", org: "", contact: "" };

function validate(lead: Lead): Partial<Record<LeadField, string>> {
  const errors: Partial<Record<LeadField, string>> = {};
  if (lead.name.trim().length < 2) errors.name = "Nhập họ tên của bạn.";
  if (lead.org.trim().length < 2) errors.org = "Nhập tên phòng tập, câu lạc bộ hoặc giải đấu.";
  const contact = lead.contact.trim();
  if (!contact) {
    errors.contact = "Nhập email hoặc số điện thoại để nhận bảng giá.";
  } else if (!EMAIL_RE.test(contact) && !PHONE_RE.test(contact.replace(/[^\d]/g, ""))) {
    errors.contact = "Email hoặc số điện thoại chưa đúng định dạng.";
  }
  return errors;
}

export function PartnerForm() {
  const [lead, setLead] = useState<Lead>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<LeadField, boolean>>>({});
  const [done, setDone] = useState(false);

  const errors = validate(lead);
  const show = (field: LeadField) => (touched[field] ? errors[field] : undefined);

  const setField = (field: LeadField, value: string) => {
    setLead((current) => ({ ...current, [field]: value }));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setTouched({ name: true, org: true, contact: true });
    if (Object.keys(errors).length > 0) {
      const first = (["name", "org", "contact"] as const).find((field) => errors[field]);
      if (first) document.getElementById(`lead-${first}`)?.focus();
      return;
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      const current = Array.isArray(parsed) ? parsed : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...current, lead]));
    } catch {
      // Demo-only storage; the confirmation still works without it.
    }
    setDone(true);
  };

  const fields: { field: LeadField; label: string; type: string; placeholder: string; autoComplete: string }[] = [
    { field: "name", label: "Họ và tên", type: "text", placeholder: "Nguyễn An", autoComplete: "name" },
    { field: "org", label: "Đơn vị", type: "text", placeholder: "Phòng tập, câu lạc bộ, giải đấu", autoComplete: "organization" },
    { field: "contact", label: "Email hoặc số điện thoại", type: "text", placeholder: "an@vidu.vn · 0901 234 567", autoComplete: "email" },
  ];

  return (
    <section className="section partner" id="hop-tac" aria-labelledby="partner-title">
      <div className="container partner__grid">
        <div>
          <p className="eyebrow">Hợp tác B2B</p>
          <h2 id="partner-title">Bán tại phòng tập, sân chơi hoặc giải chạy?</h2>
          <p className="lead">
            Giá đối tác 58.000đ/hộp (3.867đ/gói), đặt tại quầy dinh dưỡng và trạm tiếp nước của sự
            kiện. Để lại thông tin, đội B2B gửi bảng giá và chính sách trưng bày.
          </p>
          <ul className="partner__list">
            <li>Chuỗi phòng gym, sân pickleball, sân cầu lông, câu lạc bộ chạy bộ.</li>
            <li>Ban tổ chức giải chạy phong trào, trạm tiếp nước.</li>
            <li>Chính sách đặt hộp và dùng thử tại sự kiện.</li>
          </ul>
        </div>

        {done ? (
          <div className="capture__success" role="status">
            <span className="capture__stamp">Đã ghi nhận</span>
            <p>
              Cảm ơn, <strong>{lead.name}</strong>. Chúng tôi sẽ liên hệ qua{" "}
              <strong>{lead.contact}</strong> để gửi bảng giá cho {lead.org}.
            </p>
            <button
              type="button"
              className="link-arrow"
              onClick={() => {
                setDone(false);
                setLead(EMPTY);
                setTouched({});
              }}
            >
              Gửi yêu cầu khác
            </button>
          </div>
        ) : (
          <form className="lead-form" onSubmit={onSubmit} noValidate>
            {fields.map((item) => {
              const error = show(item.field);
              return (
                <div className="lead-form__field" key={item.field}>
                  <label htmlFor={`lead-${item.field}`}>{item.label}</label>
                  <input
                    id={`lead-${item.field}`}
                    name={item.field}
                    type={item.type}
                    autoComplete={item.autoComplete}
                    placeholder={item.placeholder}
                    value={lead[item.field]}
                    onChange={(event) => setField(item.field, event.target.value)}
                    onBlur={() => setTouched((current) => ({ ...current, [item.field]: true }))}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `lead-${item.field}-error` : undefined}
                    required
                  />
                  {error && (
                    <p className="lead-form__error" id={`lead-${item.field}-error`} role="alert">
                      {error}
                    </p>
                  )}
                </div>
              );
            })}
            <button type="submit" className="btn btn--lg btn--wide">
              Gửi yêu cầu
            </button>
            <p className="capture__help">
              Bản demo tĩnh: thông tin được lưu trên thiết bị của bạn, chưa gửi tới máy chủ.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}

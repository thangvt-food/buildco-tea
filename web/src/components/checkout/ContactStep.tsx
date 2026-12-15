import { CITIES, type CheckoutData, type ContactErrors, type ContactField } from "./types";
import { Field } from "./Field";

type Props = {
  data: CheckoutData;
  errors: ContactErrors;
  touched: Record<string, boolean>;
  onChange: (field: ContactField, value: string) => void;
  onBlur: (field: string) => void;
};

export function ContactStep({ data, errors, touched, onChange, onBlur }: Props) {
  const show = (field: keyof ContactErrors) => (touched[field] ? errors[field] : undefined);

  return (
    <div className="checkout-step">
      <div className="checkout-step__head">
        <p>Không cần tài khoản. Chỉ dùng thông tin để giao đơn.</p>
      </div>

      <div className="checkout-grid">
        <Field id="co-name" label="Họ và tên" required error={show("name")}>
          <input
            id="co-name"
            name="name"
            autoComplete="name"
            value={data.name}
            onChange={(event) => onChange("name", event.target.value)}
            onBlur={() => onBlur("name")}
            aria-invalid={Boolean(show("name"))}
            aria-describedby={show("name") ? "co-name-error" : undefined}
            required
          />
        </Field>

        <Field id="co-phone" label="Số điện thoại" required error={show("phone")}>
          <input
            id="co-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="0901 234 567"
            value={data.phone}
            onChange={(event) => onChange("phone", event.target.value)}
            onBlur={() => onBlur("phone")}
            aria-invalid={Boolean(show("phone"))}
            aria-describedby={show("phone") ? "co-phone-error" : undefined}
            required
          />
        </Field>

        <Field id="co-email" label="Email" error={show("email")} hint="Không bắt buộc — để nhận xác nhận đơn." className="field--full">
          <input
            id="co-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="ban@vidu.vn"
            value={data.email}
            onChange={(event) => onChange("email", event.target.value)}
            onBlur={() => onBlur("email")}
            aria-invalid={Boolean(show("email"))}
            aria-describedby={show("email") ? "co-email-error" : "co-email-hint"}
          />
        </Field>

        <Field id="co-city" label="Tỉnh / thành" required error={show("city")}>
          <select
            id="co-city"
            name="city"
            autoComplete="address-level1"
            value={data.city}
            onChange={(event) => onChange("city", event.target.value)}
            onBlur={() => onBlur("city")}
            aria-invalid={Boolean(show("city"))}
            aria-describedby={show("city") ? "co-city-error" : undefined}
            required
          >
            <option value="">Chọn tỉnh/thành</option>
            {CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </Field>

        <Field id="co-address" label="Địa chỉ giao hàng" required error={show("address")} className="field--full">
          <input
            id="co-address"
            name="address"
            autoComplete="street-address"
            placeholder="Số nhà, đường, phường/xã, quận/huyện"
            value={data.address}
            onChange={(event) => onChange("address", event.target.value)}
            onBlur={() => onBlur("address")}
            aria-invalid={Boolean(show("address"))}
            aria-describedby={show("address") ? "co-address-error" : undefined}
            required
          />
        </Field>

        <Field id="co-note" label="Ghi chú cho đơn" hint="Không bắt buộc: giờ giao, cổng, lời nhắn." className="field--full">
          <textarea
            id="co-note"
            name="note"
            rows={3}
            value={data.note}
            onChange={(event) => onChange("note", event.target.value)}
          />
        </Field>
      </div>

      <p className="checkout-step__fine">
        Thông tin chỉ dùng cho đơn hàng này. Bản demo lưu dữ liệu trên thiết bị của bạn.
      </p>
    </div>
  );
}

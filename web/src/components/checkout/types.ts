import type { CartLine } from "../../lib/pricing";

export type Payment = "cod" | "bank";

export type CheckoutData = {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  note: string;
  payment: Payment;
};

export const EMPTY_CHECKOUT: CheckoutData = {
  name: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  note: "",
  payment: "cod",
};

export const CITIES = ["TP. Hồ Chí Minh", "Hà Nội", "Đà Nẵng", "Tỉnh/thành khác"];

export type ContactErrors = Partial<Record<"name" | "phone" | "email" | "address" | "city", string>>;
export type ContactField = "name" | "phone" | "email" | "address" | "city" | "note";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact(data: CheckoutData): ContactErrors {
  const errors: ContactErrors = {};
  if (data.name.trim().length < 2) errors.name = "Nhập họ tên (ít nhất 2 ký tự).";
  const phone = data.phone.replace(/[^\d+]/g, "").replace(/^\+84/, "0");
  if (!/^0\d{9}$/.test(phone)) errors.phone = "Số điện thoại 10 số, bắt đầu bằng 0.";
  if (data.email.trim() && !EMAIL_RE.test(data.email.trim())) errors.email = "Email chưa đúng định dạng.";
  if (data.address.trim().length < 8) errors.address = "Nhập địa chỉ giao hàng cụ thể (số nhà, đường, phường).";
  if (!data.city) errors.city = "Chọn tỉnh/thành.";
  return errors;
}

export type PlacedOrder = {
  code: string;
  createdAt: string;
  lines: CartLine[];
  data: CheckoutData;
  subtotal: number;
  shipping: number;
  total: number;
};

export const PAYMENT_LABEL: Record<Payment, string> = {
  cod: "Thanh toán khi nhận hàng (COD)",
  bank: "Chuyển khoản / VietQR",
};

import { SHIPPING_COUNTRIES, type ShippingCountry } from "@/lib/shipping";

// Dados de contacto e morada pedidos na página de checkout

export type ShippingDetails = {
  name: string;
  email: string;
  phone: string;
  line1: string;
  line2: string;
  postalCode: string;
  city: string;
  country: ShippingCountry;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PT_POSTAL_CODE = /^\d{4}-\d{3}$/;

export type FieldErrors = Partial<Record<keyof ShippingDetails, string>>;

const text = (value: unknown, max = 200) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export function validateShipping(input: unknown): {
  shipping: ShippingDetails;
  errors: FieldErrors;
} {
  const v = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const country = SHIPPING_COUNTRIES.some((c) => c.code === v.country)
    ? (v.country as ShippingCountry)
    : "PT";

  const shipping: ShippingDetails = {
    name: text(v.name, 100),
    email: text(v.email, 200),
    phone: text(v.phone, 30),
    line1: text(v.line1),
    line2: text(v.line2),
    postalCode: text(v.postalCode, 10),
    city: text(v.city, 100),
    country,
  };

  const errors: FieldErrors = {};
  if (shipping.name.length < 2) errors.name = "Indica o teu nome.";
  if (!EMAIL.test(shipping.email)) errors.email = "Indica um email válido.";
  if (shipping.phone && !/^[+\d\s()-]{6,30}$/.test(shipping.phone))
    errors.phone = "Telefone inválido.";
  if (shipping.line1.length < 3) errors.line1 = "Indica a morada.";
  if (!PT_POSTAL_CODE.test(shipping.postalCode))
    errors.postalCode = "Usa o formato 1234-567.";
  if (shipping.city.length < 2) errors.city = "Indica a localidade.";

  return { shipping, errors };
}

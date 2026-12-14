import { getProductBySlug, type Product } from "@/data/products";
import { SHIPPING_COUNTRIES, type ShippingCountry } from "@/lib/shipping";

// Formato do pedido enviado pela página de checkout para /api/checkout

export type CheckoutItem = {
  slug: string;
  color: string;
  size: string;
  quantity: number;
};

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

export type CheckoutRequest = {
  items: CheckoutItem[];
  shipping: ShippingDetails;
};

export type ValidLine = CheckoutItem & { product: Product };

const MAX_QUANTITY = 10;
const MAX_LINES = 50;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PT_POSTAL_CODE = /^\d{4}-\d{3}$/;

export type FieldErrors = Partial<Record<keyof ShippingDetails, string>>;

const text = (value: unknown, max = 200) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

// Usada no browser (para mostrar erros) e no servidor (para não confiar no browser)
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

// Confirma cada artigo contra o catálogo: preço, cor e tamanho vêm sempre de products.ts
export function validateItems(input: unknown): ValidLine[] | null {
  if (!Array.isArray(input) || input.length === 0 || input.length > MAX_LINES) return null;

  const lines: ValidLine[] = [];
  for (const raw of input) {
    if (typeof raw !== "object" || raw === null) return null;
    const { slug, color, size, quantity } = raw as Record<string, unknown>;
    if (typeof slug !== "string" || typeof color !== "string" || typeof size !== "string")
      return null;
    if (!Number.isInteger(quantity) || (quantity as number) < 1 || (quantity as number) > MAX_QUANTITY)
      return null;

    const product = getProductBySlug(slug);
    if (!product || !product.colors.includes(color) || !product.sizes.includes(size)) return null;

    lines.push({ slug, color, size, quantity: quantity as number, product });
  }
  return lines;
}

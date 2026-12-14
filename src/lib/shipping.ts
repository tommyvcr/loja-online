// Regras de envio partilhadas pelo carrinho, pelo checkout e pelo servidor
export const FREE_SHIPPING_FROM = 25;
export const SHIPPING_COST = 3.9;

export function shippingFor(subtotal: number) {
  return subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST;
}

// Por agora só enviamos para Portugal
export const SHIPPING_COUNTRIES = [{ code: "PT", name: "Portugal" }] as const;
export type ShippingCountry = (typeof SHIPPING_COUNTRIES)[number]["code"];

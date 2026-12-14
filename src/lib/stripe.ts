import "server-only";
import Stripe from "stripe";

let client: Stripe | null = null;

// Cria o cliente só quando é preciso, para o build não exigir a chave
export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  if (!client) client = new Stripe(key);
  return client;
}

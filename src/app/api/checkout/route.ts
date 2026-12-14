import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { shippingFor } from "@/lib/shipping";
import { validateItems, validateShipping } from "@/lib/checkout";

const toCents = (euros: number) => Math.round(euros * 100);

// Cria uma sessão do Stripe Checkout e devolve o endereço para onde o cliente deve ir
export async function POST(request: Request) {
  const stripe = getStripe();
  if (!stripe) {
    return Response.json(
      { error: "Os pagamentos ainda não estão configurados." },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Pedido inválido." }, { status: 400 });
  }
  const { items, shipping: rawShipping } = (body ?? {}) as Record<string, unknown>;

  const lines = validateItems(items);
  if (!lines) {
    return Response.json(
      { error: "O carrinho tem artigos inválidos. Atualiza a página e tenta de novo." },
      { status: 400 }
    );
  }

  const { shipping, errors } = validateShipping(rawShipping);
  if (Object.keys(errors).length > 0) {
    return Response.json({ error: "Verifica os dados de envio.", errors }, { status: 400 });
  }

  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  const shippingCost = shippingFor(subtotal);
  const origin = process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin;

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = lines.map((line) => ({
    quantity: line.quantity,
    price_data: {
      currency: "eur",
      unit_amount: toCents(line.product.price),
      product_data: {
        name: line.product.name,
        description: `${line.color} · ${line.size}`,
        metadata: { slug: line.slug, color: line.color, size: line.size },
      },
    },
  }));

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      locale: "pt",
      line_items: lineItems,
      customer_email: shipping.email,
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            display_name: shippingCost === 0 ? "Envio grátis" : "Envio standard",
            fixed_amount: { amount: toCents(shippingCost), currency: "eur" },
          },
        },
      ],
      payment_intent_data: {
        shipping: {
          name: shipping.name,
          phone: shipping.phone || undefined,
          address: {
            line1: shipping.line1,
            line2: shipping.line2 || undefined,
            postal_code: shipping.postalCode,
            city: shipping.city,
            country: shipping.country,
          },
        },
      },
      metadata: {
        name: shipping.name,
        phone: shipping.phone,
        address: [shipping.line1, shipping.line2, `${shipping.postalCode} ${shipping.city}`, shipping.country]
          .filter(Boolean)
          .join(", ")
          .slice(0, 500),
      },
      success_url: `${origin}/checkout/sucesso?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout`,
    });

    if (!session.url) throw new Error("Sessão sem URL");
    return Response.json({ url: session.url });
  } catch (error) {
    console.error("Erro ao criar sessão do Stripe:", error);
    return Response.json(
      { error: "Não foi possível iniciar o pagamento. Tenta de novo daqui a pouco." },
      { status: 502 }
    );
  }
}

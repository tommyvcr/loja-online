import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getStripe } from "@/lib/stripe";
import ClearCartOnMount from "@/components/ClearCartOnMount";

export const metadata: Metadata = { title: "Encomenda confirmada | MachadoINC" };

type Props = { searchParams: Promise<{ session_id?: string | string[] }> };

async function getSession(id: string | undefined) {
  const stripe = getStripe();
  if (!stripe || !id || !id.startsWith("cs_")) return null;
  try {
    return await stripe.checkout.sessions.retrieve(id);
  } catch {
    return null;
  }
}

export default function CheckoutSuccessPage({ searchParams }: Props) {
  return (
    <main className="mx-auto max-w-2xl px-6 pb-24 pt-28">
      <Suspense fallback={<h1 className="text-4xl font-bold">A confirmar o pagamento…</h1>}>
        <OrderStatus searchParams={searchParams} />
      </Suspense>
      <Link
        href="/novidades"
        className="mt-8 inline-block rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition hover:bg-neutral-200"
      >
        Continuar a comprar
      </Link>
    </main>
  );
}

// Lê o pedido e pergunta ao Stripe se a sessão foi paga
async function OrderStatus({ searchParams }: Props) {
  const { session_id } = await searchParams;
  const session = await getSession(typeof session_id === "string" ? session_id : undefined);
  const paid = session?.payment_status === "paid";

  if (!paid) {
    return (
      <>
        <h1 className="text-4xl font-bold">Ainda não temos confirmação</h1>
        <p className="mt-4 text-neutral-400">
          Não conseguimos confirmar o pagamento desta encomenda. Se foste cobrado, contacta-nos e
          resolvemos.
        </p>
      </>
    );
  }

  return (
    <>
      <ClearCartOnMount />
      <h1 className="text-4xl font-bold">Obrigado pela compra!</h1>
      <p className="mt-4 text-neutral-400">
        O pagamento foi confirmado e vamos preparar a tua encomenda.
      </p>
    </>
  );
}

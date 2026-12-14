import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

export const metadata: Metadata = { title: "Encomenda confirmada | MachadoINC" };

type Props = { searchParams: Promise<{ nome?: string | string[] }> };

export default function CheckoutSuccessPage({ searchParams }: Props) {
  return (
    <main className="mx-auto max-w-2xl px-6 pb-24 pt-28">
      <Suspense fallback={<h1 className="text-4xl font-bold">Obrigado pela compra!</h1>}>
        <Greeting searchParams={searchParams} />
      </Suspense>
      <p className="mt-4 text-neutral-400">
        A tua encomenda foi registada. Esta loja é uma demonstração, por isso nada foi cobrado nem
        vai ser enviado.
      </p>
      <Link
        href="/novidades"
        className="mt-8 inline-block rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition hover:bg-neutral-200"
      >
        Continuar a comprar
      </Link>
    </main>
  );
}

async function Greeting({ searchParams }: Props) {
  const { nome } = await searchParams;
  const name = typeof nome === "string" ? nome.trim().slice(0, 40) : "";
  return <h1 className="text-4xl font-bold">Obrigado pela compra{name ? `, ${name}` : ""}!</h1>;
}

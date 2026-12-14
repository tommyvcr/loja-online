import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Coleções | MachadoINC",
  // Página provisória: não indexar até haver coleções reais
  robots: { index: false },
};

export default function ColecoesPage() {
  return (
    <main className="mx-auto flex max-w-7xl flex-1 flex-col items-start px-6 pb-24 pt-28">
      <h1 className="text-4xl font-bold">Coleções</h1>
      <p className="mt-2 max-w-xl text-neutral-400">
        As coleções MachadoINC estão a ser preparadas. Enquanto isso, vê as
        últimas peças ou explora o catálogo completo.
      </p>

      <div className="mt-8 flex gap-4">
        <Link
          href="/novidades"
          className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-neutral-200"
        >
          Ver novidades
        </Link>
        <Link
          href="/roupa"
          className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold transition hover:border-white"
        >
          Ver roupa
        </Link>
      </div>
    </main>
  );
}

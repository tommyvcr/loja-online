import type { Metadata } from "next";
import CheckoutForm from "@/components/CheckoutForm";

export const metadata: Metadata = { title: "Finalizar compra | MachadoINC" };

export default function CheckoutPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 pb-24 pt-28">
      <h1 className="text-4xl font-bold">Finalizar compra</h1>
      <CheckoutForm />
    </main>
  );
}

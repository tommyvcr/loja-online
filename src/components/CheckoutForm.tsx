"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useCart, useHydrated } from "@/lib/cart";
import { SHIPPING_COUNTRIES, shippingFor } from "@/lib/shipping";
import { validateShipping, type FieldErrors, type ShippingDetails } from "@/lib/checkout";

const EMPTY_SHIPPING: ShippingDetails = {
  name: "",
  email: "",
  phone: "",
  line1: "",
  line2: "",
  postalCode: "",
  city: "",
  country: "PT",
};

const inputClass =
  "mt-1 w-full rounded-lg border border-neutral-700 bg-transparent px-4 py-3 text-sm text-white outline-none transition focus:border-white aria-[invalid=true]:border-red-500";

export default function CheckoutForm() {
  const { lines, count, subtotal } = useCart();
  const hydrated = useHydrated();
  const [form, setForm] = useState<ShippingDetails>(EMPTY_SHIPPING);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!hydrated) return <div className="mt-10 h-40" />;

  if (lines.length === 0) {
    return (
      <div className="mt-10">
        <p className="text-neutral-400">O teu carrinho está vazio.</p>
        <Link
          href="/roupa"
          className="mt-6 inline-block rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition hover:bg-neutral-200"
        >
          Ver roupa
        </Link>
      </div>
    );
  }

  const shipping = shippingFor(subtotal);
  const total = subtotal + shipping;

  const update = (field: keyof ShippingDetails) => (value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setMessage(null);

    const { shipping: cleaned, errors: found } = validateShipping(form);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: lines.map(({ slug, color, size, quantity }) => ({ slug, color, size, quantity })),
          shipping: cleaned,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        url?: string;
        error?: string;
        errors?: FieldErrors;
      };

      if (response.ok && data.url) {
        // Vai para a página de pagamento do Stripe; o carrinho só é limpo depois de pagar
        window.location.assign(data.url);
        return;
      }
      if (data.errors) setErrors(data.errors);
      setMessage(data.error ?? "Algo correu mal. Tenta de novo.");
    } catch {
      setMessage("Sem ligação. Verifica a internet e tenta de novo.");
    }
    setSubmitting(false);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mt-10 grid gap-12 lg:grid-cols-[1fr_360px]">
      <div className="space-y-10">
        <fieldset className="space-y-4">
          <legend className="text-lg font-semibold">Contacto</legend>
          <Field label="Nome completo" name="name" autoComplete="name" value={form.name} error={errors.name} onChange={update("name")} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Email" name="email" type="email" autoComplete="email" value={form.email} error={errors.email} onChange={update("email")} />
            <Field label="Telefone (opcional)" name="phone" type="tel" autoComplete="tel" value={form.phone} error={errors.phone} onChange={update("phone")} />
          </div>
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="text-lg font-semibold">Morada de envio</legend>
          <Field label="Morada" name="line1" autoComplete="address-line1" value={form.line1} error={errors.line1} onChange={update("line1")} />
          <Field label="Andar, porta, etc. (opcional)" name="line2" autoComplete="address-line2" value={form.line2} error={errors.line2} onChange={update("line2")} />
          <div className="grid gap-4 sm:grid-cols-[160px_1fr]">
            <Field label="Código postal" name="postalCode" autoComplete="postal-code" placeholder="1234-567" value={form.postalCode} error={errors.postalCode} onChange={update("postalCode")} />
            <Field label="Localidade" name="city" autoComplete="address-level2" value={form.city} error={errors.city} onChange={update("city")} />
          </div>
          <label className="block text-sm text-neutral-300">
            País
            <select
              name="country"
              autoComplete="country"
              value={form.country}
              onChange={(e) => update("country")(e.target.value)}
              className={`${inputClass} bg-neutral-950`}
            >
              {SHIPPING_COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
        </fieldset>
      </div>

      <aside className="h-fit rounded-lg border border-white/10 p-6">
        <h2 className="text-lg font-semibold">Resumo da encomenda</h2>

        <ul className="mt-4 space-y-4">
          {lines.map((line) => (
            <li key={line.key} className="flex gap-3 text-sm">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md bg-neutral-800">
                <Image
                  src={`/images/products/${line.product.slug}.jpg`}
                  alt={line.product.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="font-medium">{line.product.name}</p>
                <p className="text-neutral-400">
                  {line.color} · {line.size} · {line.quantity}×
                </p>
              </div>
              <p>{(line.product.price * line.quantity).toFixed(2)} €</p>
            </li>
          ))}
        </ul>

        <dl className="mt-6 space-y-3 border-t border-white/10 pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-neutral-400">
              Subtotal ({count} {count === 1 ? "artigo" : "artigos"})
            </dt>
            <dd>{subtotal.toFixed(2)} €</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-neutral-400">Envio</dt>
            <dd>{shipping === 0 ? "Grátis" : `${shipping.toFixed(2)} €`}</dd>
          </div>
          <div className="flex justify-between border-t border-white/10 pt-3 text-base font-semibold">
            <dt>Total</dt>
            <dd>{total.toFixed(2)} €</dd>
          </div>
        </dl>

        {message && (
          <p role="alert" className="mt-4 text-sm text-red-400">
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="mt-6 w-full rounded-full bg-white py-4 text-sm font-semibold text-black transition hover:bg-neutral-200 disabled:cursor-wait disabled:opacity-60"
        >
          {submitting ? "A redirecionar…" : "Pagar com Stripe"}
        </button>
        <p className="mt-3 text-center text-xs text-neutral-500">
          O pagamento é feito na página segura do Stripe.
        </p>
        <Link
          href="/carrinho"
          className="mt-4 block text-center text-sm text-neutral-400 underline-offset-4 hover:text-white hover:underline"
        >
          Voltar ao carrinho
        </Link>
      </aside>
    </form>
  );
}

type FieldProps = {
  label: string;
  name: keyof ShippingDetails;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
};

function Field({ label, name, value, error, onChange, type = "text", autoComplete, placeholder }: FieldProps) {
  const errorId = `${name}-error`;
  return (
    <label className="block text-sm text-neutral-300">
      {label}
      <input
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={inputClass}
      />
      {error && (
        <span id={errorId} className="mt-1 block text-xs text-red-400">
          {error}
        </span>
      )}
    </label>
  );
}

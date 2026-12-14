# loja-online

## Pagamentos (Stripe Checkout)

1. Copia `.env.example` para `.env.local` e põe a tua chave de teste do Stripe em `STRIPE_SECRET_KEY` (`sk_test_...`).
2. `npm run dev` e faz uma compra em `/checkout` com o cartão de teste `4242 4242 4242 4242`.
3. Em produção, define `STRIPE_SECRET_KEY` e `NEXT_PUBLIC_SITE_URL` nas variáveis de ambiente do alojamento.

Os preços são sempre recalculados no servidor a partir de `src/data/products.ts`.

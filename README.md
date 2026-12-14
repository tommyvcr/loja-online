# MachadoINC — loja online

Loja online da marca de streetwear **MachadoINC**, feita com Next.js. Tem catálogo de produtos, páginas por categoria, página de produto e carrinho.

> Ainda não há backend: o catálogo está em `src/data/products.ts` e o carrinho é guardado no `localStorage` do browser. O checkout ainda não existe.

## Tecnologias

- [Next.js](https://nextjs.org) 16 (App Router, Turbopack, `cacheComponents`)
- React 19 e TypeScript
- Tailwind CSS 4
- [Motion](https://motion.dev) para animações
- ESLint 9

## Requisitos

- Node.js 20.9 ou mais recente (o CI usa o Node 22)
- npm

## Como correr o projeto

```bash
# 1. Instalar as dependências
npm ci

# 2. Arrancar o servidor de desenvolvimento
npm run dev
```

Depois abre [http://localhost:3000](http://localhost:3000) no browser. As alterações aos ficheiros aparecem logo na página.

## Scripts

| Comando         | O que faz                                        |
| --------------- | ------------------------------------------------ |
| `npm run dev`   | Servidor de desenvolvimento em `localhost:3000`  |
| `npm run build` | Gera a versão de produção                        |
| `npm run start` | Serve a versão de produção (corre o `build` antes) |
| `npm run lint`  | Verifica o código com o ESLint                   |

## Estrutura

```
src/
  app/          Páginas (rotas do App Router)
    roupa/        Roupa, com filtro por categoria (?categoria=hoodies)
    acessorios/   Acessórios
    novidades/    Novidades
    colecoes/     Coleções
    produtos/[slug]/  Página de cada produto
    carrinho/     Carrinho
  components/   Componentes React (Header, Hero, ProductCard, CartView, …)
  data/         Catálogo de produtos (products.ts)
  lib/          Lógica do carrinho (cart.ts)
public/images/  Fotografias dos produtos, categorias e logótipos
```

### Adicionar um produto

1. Acrescenta o produto à lista em `src/data/products.ts`, com um `id` e um `slug` novos.
2. Coloca a fotografia em `public/images/products/<slug>.jpg` (o nome do ficheiro tem de ser igual ao `slug`).

## Integração contínua

Cada push para `main` e cada pull request corre o workflow [CI](.github/workflows/ci.yml), que faz `npm run lint` e `npm run build`. Se um dos dois falhar, o PR fica marcado a vermelho.

## Fluxo de trabalho

Cada funcionalidade é feita num branch próprio (`feat/...`) e entra em `main` através de um pull request.

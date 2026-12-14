# MachadoINC — loja online (projeto de aprendizagem)

Loja online de uma marca de roupa **unissexo inventada, a MachadoINC**. Tudo é fictício e serve só para aprendizagem e portefólio.

## Sobre o Tomas e como trabalhar com ele

- Estudante de Engenharia Informática (ISEC, Coimbra). Já tem experiência com HTML/CSS/JavaScript.
- Objetivos do projeto: perceber todo o processo de fazer um bom site, ganhar competências valorizadas pelas empresas, aprender GitHub, criar um portefólio onde vai juntando projetos e compreender arquiteturas e linguagens.
- Responder **em português europeu**, com explicações passo a passo, analogias visuais (a loja física: montra, armazém, caixa) e código comentado.
- O Tomas escreve e corre o código ele próprio; o objetivo é aprender, não só copiar. Explicar o porquê de cada passo.
- O Tomas está a mudar do Windows para **Linux** (terminal bash). Usar comandos bash (`rm -rf .next`, `mv`, `ls`), nunca PowerShell. A distro e o editor ainda não foram indicados: perguntar se for relevante.
- Repositório no Linux: `~/dev/loja-online` (clonado do GitHub; antes estava em `C:\dev\loja-online` no Windows).
- Linux distingue maiúsculas de minúsculas nos nomes de ficheiros (tal como o servidor de produção): o nome do ficheiro tem de ser exatamente igual ao do código (`hero.jpg`, e o nome das fotos = `slug`).
- O `gh` (GitHub CLI) pode não estar instalado: os Pull Requests têm sido abertos e fundidos no browser. Se for instalado, usar `gh auth login`.
- Node 20 ou superior (instalar com `nvm`). Depois de clonar: `npm install` e `npm run dev` (deixar a correr num terminal; usar outro para o Git).

## Fluxo de Git

- Nunca trabalhar diretamente no `main`: um branch por tarefa (`feat/...`, `fix/...`, `docs/...`).
- Commits pequenos com prefixo: `feat:`, `fix:`, `docs:`.
- `git push -u origin <branch>`, abrir PR no GitHub, fundir, depois `git checkout main` e `git pull`.
- Nunca fazer commit de segredos (`.env`, chaves). O repositório é público.

## Stack

- Next.js 16 (App Router, pasta `src/`), TypeScript, Tailwind CSS, Motion (`import ... from "motion/react"`).
- Nesta versão do Next.js, `params` e `searchParams` são **Promises** (usar `await`).
- Tema escuro fixo (`bg-black text-white` no `<body>`).

## Estrutura

```
public/images/
  hero.jpg                 imagem larga da home
  products/<slug>.jpg      uma foto quadrada por produto (nome = slug)
  categories/*.jpg         fotos das categorias
  logo/                    logo-white.png, logo-black.png, symbol-white.png
src/
  app/                     páginas (cada pasta é uma rota)
    page.tsx               home
    produtos/[slug]/       detalhe do produto
    roupa/ acessorios/ novidades/ colecoes/   listagens (/roupa tem filtro ?categoria=)
    carrinho/              carrinho
    icon.png               favicon
  components/              Header, Hero, Reveal, FeaturedCarousel, CategoryGrid,
                           ProductCard, ProductGrid, CategoryFilter, ProductOptions, CartView
  data/products.ts         catálogo (8 produtos) + getProductBySlug, getRelatedProducts
  lib/cart.ts              carrinho (useSyncExternalStore + localStorage)
```

## Decisões a manter

- Fotos de produtos quadradas (`aspect-square`), com o nome do ficheiro igual ao `slug`.
- O carrinho guarda só `slug`, cor, tamanho e quantidade. **O preço vem sempre do catálogo**, nunca do cliente.
- Dados do `localStorage` e `searchParams` são sempre validados antes de usar.
- Componentes de servidor por defeito; `"use client"` só onde há estado ou eventos.

## Estado atual

Feito: Git/GitHub, projeto Next.js, home dinâmica (hero com parallax, carrossel, categorias, animações ao scroll), imagens e logo, página de produto, listagens com filtro, carrinho com contador no cabeçalho e página `/carrinho`.
Verificar se o último branch (`feat/carrinho`) já foi fundido no `main`.

## Próximos passos

1. Checkout: formulário de morada com validação e pagamento de teste (Stripe em modo teste) — primeira API route.
2. Backend a sério: base de dados PostgreSQL, produtos e encomendas fora do ficheiro de dados.
3. Login de clientes e painel de administração.
4. Deploy (por exemplo Vercel), testes básicos, GitHub Actions.
5. Site de portefólio que reúne este e os próximos projetos.

Pendentes pequenos: ordenação por preço em `/roupa` (desafio opcional) e regenerar fotos de IA com logótipos deformados (gorro e calças).

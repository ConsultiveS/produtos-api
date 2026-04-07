# Fake Products API (Bun + Elysia + TypeScript + Scalar)

API para gerar produtos fake voltada para desenvolvimento de:

- Single Shop (loja unica)
- Marketplace (multiplos sellers)

Projeto focado em tipagem forte com TypeScript, OpenAPI documentado por parametros e tipos, e UI de documentacao com Scalar no tema `mars`.

## Stack

- Bun
- Elysia
- TypeScript (strict)
- @elysiajs/openapi
- Scalar (provider do OpenAPI plugin)
- Faker (dados fake)

## Requisitos

- Bun 1.2+

## Como rodar

```bash
bun install
bun run dev
```

API local:

- App: `http://localhost:3000`
- Scalar Docs (Mars): `http://localhost:3000/docs`
- OpenAPI JSON: `http://localhost:3000/docs/json`

## Scripts

```bash
bun run dev
bun run start
bun run typecheck
```

## Estrutura

```text
.
├── index.ts
├── src
│   ├── app.ts
│   ├── domain
│   │   └── product.ts
│   ├── routes
│   │   └── product-routes.ts
│   ├── schemas
│   │   └── product-schema.ts
│   ├── services
│   │   └── product-service.ts
│   └── utils
│       └── pagination.ts
└── README.md
```

## Regras implementadas

- Rotas separadas por contexto:
  - `/api/single-shop/*`
  - `/api/marketplace/*`
- Limite de geracao por contexto:
  - Single Shop: max `50`
  - Marketplace: max `150`
- Paginacao (`page`, `perPage`, `meta`)
- Filtros por:
  - `type`
  - `category`
  - `search`
- Produtos com:
  - imagens
  - descricoes curta/longa
  - marca
  - categoria
  - tipo
  - tags
  - atributos
  - variacoes
  - avaliacoes e reviews
- Marketplace inclui seller por produto.

## Rotas

### Health

- `GET /health`

### Single Shop

- `GET /api/single-shop/products`
- `GET /api/single-shop/products/:id`
- `GET /api/single-shop/categories`

### Marketplace

- `GET /api/marketplace/products`
- `GET /api/marketplace/products/:id`
- `GET /api/marketplace/categories`

## Query params de listagem

Disponivel em ambas as rotas `/products`:

- `page`: pagina atual (min 1)
- `perPage`: itens por pagina (min 1, max 50)
- `limit`: total de itens gerados para consulta (respeita limite do contexto)
- `type`: `simple | variable | bundle | digital | service`
- `category`: `electronics | fashion | home | beauty | sports | books | food | pets | toys | automotive`
- `search`: busca textual em titulo, marca e tags

## Exemplos

Listar produtos de marketplace:

```bash
curl "http://localhost:3000/api/marketplace/products?page=1&perPage=12&limit=80"
```

Filtrar por tipo e categoria:

```bash
curl "http://localhost:3000/api/single-shop/products?type=variable&category=fashion"
```

Buscar por ID:

```bash
curl "http://localhost:3000/api/marketplace/products/marketplace-prd-7"
```

## OpenAPI + Scalar

A documentacao e gerada automaticamente por schema do Elysia (`query`, `params`, `response`) e publicada em:

- `/docs` (Scalar com tema `mars`)
- `/docs/json` (spec OpenAPI JSON)

## Tipagem forte

O projeto usa:

- `strict: true`
- tipos de dominio dedicados para produto
- contratos de request/response validados com schema
- enums literais para categoria/tipo/status/contexto

## Observacoes

- Os dados sao fake e reproduziveis por contexto (seed interna por ambiente de geracao).
- IDs seguem padrao:
  - Single Shop: `single-shop-prd-{n}`
  - Marketplace: `marketplace-prd-{n}`

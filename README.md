# Node API Template

Template base para APIs Node com TypeScript.

## Stack fixa

- Express
- express-async-errors
- dotenv
- zod
- TSX
- TypeScript
- middleware global de tratamento de erros

## Uso rapido (depois de clonar)

```bash
npm install
```

Rode em desenvolvimento:

```bash
npm run dev
```

## Scripts

- npm run dev: executa a API com hot reload via TSX.
- npm run build: compila TypeScript para dist.
- npm run start: executa a API compilada em dist (fluxo de producao).

Fluxo de producao:

```bash
npm run build
npm run start
```

## Variaveis de ambiente

No arquivo .env:

- PORT: porta HTTP da API.
- DATABASE_URL: conexao com banco (opcional por projeto).
- JWT_SECRET: segredo de autenticacao (opcional por projeto).

## Estrutura inicial

```text
src/
  controllers/
  middlewares/
  routes/
  utils/
  server.ts
```

## Alias de import

O projeto usa alias `@/` para a pasta `src/` (exemplo: `@/utils/AppError`).
No build, o script usa `tsc-alias` para reescrever os aliases no dist e manter compatibilidade com Node.

## Criar projeto com este template

1. No GitHub, clique em Use this template.
2. Crie o novo repositorio.
3. Clone o repositorio criado e rode os comandos de instalacao deste README.

## Dependencias opcionais

Prisma, Knex, SQLite, Postgres e Docker ficam para instalacao no momento de cada projeto, conforme necessidade.

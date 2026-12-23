# AGENTS.md

## Objetivo do projeto

Implementação do https://tabnews.com.br para o https://curso.dev utilizando agentes de IA.

## Comandos

```bash
npm install     # instala as dependências
npm run dev     # servidor de desenvolvimento (next dev, porta padrão 3000)
npm run build   # build de produção
npm run start   # serve o build de produção (rodar depois do build)
npm run lint    # roda o ESLint (eslint-config-next/core-web-vitals)
npm run format  # formata os arquivos com o Prettier
npm run format:check  # verifica a formatação sem alterar arquivos
npm run services:up    # sobe o PostgreSQL local (Docker), com as credenciais do .env.development
npm run services:stop  # para o container do banco
npm run services:down  # remove o container do banco
npm test        # sobe o banco, faz o build, sobe o servidor, roda os testes (Vitest) e desliga o servidor
```

## Arquitetura

- Next.js com App Router, React e JavaScript (sem TypeScript).
- As versões das dependências são fixadas de forma exata em `package.json`.
- As rotas ficam em `app/`; a API fica em `app/api/v1/`.
- O acesso ao banco (PostgreSQL 19.0) passa por `infra/database.js`.

## Convenções

O README, a interface e as mensagens de commit estão em português.

## Testes

- Toda rota precisa de um teste E2E, que acessa o servidor e o banco de verdade: sem mocks, fazendo requisições HTTP ao servidor iniciado pelo `npm test`.
- Os testes ficam em `tests/`, espelhando o caminho da rota (ex.: `tests/api/v1/status/get.test.js` para `GET /api/v1/status`).

## Fluxo de trabalho (GitHub Flow)

- Toda mudança segue o GitHub Flow: nada é commitado direto na `master`.
- Antes de criar a branch, atualize a `master` local (`git switch master && git pull`) e crie a branch a partir dela.
- Abra um Pull Request para a `master` e faça o merge por ele.
- Depois do merge, apague a branch local (`git branch -d <branch>`) e a remota (`git push origin --delete <branch>`), e volte para a `master` atualizada.

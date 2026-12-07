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
npm test        # faz o build, sobe o servidor, roda os testes (Vitest) e desliga o servidor
```

## Arquitetura

- Next.js com App Router, React e JavaScript (sem TypeScript).
- As versões das dependências são fixadas de forma exata em `package.json`.
- As rotas ficam em `app/`.

## Convenções

O README, a interface e as mensagens de commit estão em português.

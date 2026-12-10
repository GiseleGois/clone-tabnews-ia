# clone-tabnews-ia

Implementação do https://tabnews.com.br para o https://curso.dev utilizando agentes de IA

## Banco de dados local

O PostgreSQL 19.0 roda via Docker, com as credenciais em `.env.development`:

```bash
npm run services:up    # sobe o container do Postgres
npm run services:stop  # para o container
npm run services:down  # remove o container
```

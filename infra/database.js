import { Client } from "pg";

// Em ambientes como o Preview da Vercel, o banco (Neon) é informado por uma
// única DATABASE_URL e exige SSL. Sem ela, usa as credenciais separadas do
// banco local.
function lerConfiguracao() {
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl: true,
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

// Abre uma conexão por consulta e sempre a fecha no final, para não deixar
// conexões abertas no banco.
async function query(consulta) {
  const cliente = new Client(lerConfiguracao());

  await cliente.connect();

  try {
    return await cliente.query(consulta);
  } finally {
    await cliente.end();
  }
}

const database = { query };

export default database;

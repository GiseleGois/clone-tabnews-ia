import database from "../../../../infra/database";

export async function GET() {
  const updatedAt = new Date().toISOString();

  const versao = await database.query("SHOW server_version;");
  const maximoDeConexoes = await database.query("SHOW max_connections;");
  // current_database() funciona tanto com a DATABASE_URL quanto com as
  // credenciais separadas, sem depender de POSTGRES_DB.
  const conexoesAbertas = await database.query(
    "SELECT count(*)::int AS total FROM pg_stat_activity WHERE datname = current_database();",
  );

  return Response.json({
    updated_at: updatedAt,
    dependencies: {
      database: {
        version: versao.rows[0].server_version,
        max_connections: Number(maximoDeConexoes.rows[0].max_connections),
        opened_connections: conexoesAbertas.rows[0].total,
      },
    },
  });
}

import { expect, inject, test } from "vitest";

const url = inject("url");

test("GET /api/v1/status retorna a data atual e os dados do banco", async () => {
  const antes = Date.now();
  const resposta = await fetch(`${url}/api/v1/status`);
  const depois = Date.now();

  expect(resposta.status).toBe(200);

  const corpo = await resposta.json();

  const updatedAt = Date.parse(corpo.updated_at);
  expect(new Date(updatedAt).toISOString()).toBe(corpo.updated_at);
  expect(updatedAt).toBeGreaterThanOrEqual(antes - 1000);
  expect(updatedAt).toBeLessThanOrEqual(depois + 1000);

  expect(corpo.dependencies.database).toEqual({
    version: "19.0",
    max_connections: 100,
    // Só a conexão que o próprio servidor abriu para fazer a contagem.
    opened_connections: 1,
  });
});

test("GET /api/v1/status responde (sem expect, de propósito)", async () => {
  await fetch(`${url}/api/v1/status`);
});

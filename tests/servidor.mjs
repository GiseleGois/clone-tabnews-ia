import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { setTimeout as esperar } from "node:timers/promises";
import { Client } from "pg";

const TEMPO_LIMITE_MS = 30_000;
const NEXT = createRequire(import.meta.url).resolve("next/dist/bin/next");

// Executa o Next.js direto pelo Node, sem npm/npx no meio, para que o sinal de
// encerramento chegue ao próprio servidor.
function executarNext(...argumentos) {
  return spawn(process.execPath, [NEXT, ...argumentos], {
    stdio: "inherit",
    // O Vitest define NODE_ENV como "test", valor que o Next.js não espera aqui.
    env: { ...process.env, NODE_ENV: "production" },
  });
}

async function buscarPortaLivre() {
  const servidor = createServer().listen(0, "127.0.0.1");
  await once(servidor, "listening");
  const { port } = servidor.address();
  servidor.close();
  await once(servidor, "close");
  return port;
}

function encerrou(processo) {
  return processo.exitCode !== null || processo.signalCode !== null;
}

async function desligar(processo) {
  if (encerrou(processo)) {
    return;
  }

  const saida = once(processo, "exit");
  processo.kill("SIGTERM");
  const forcar = setTimeout(() => processo.kill("SIGKILL"), 5000);
  await saida;
  clearTimeout(forcar);
}

async function esperarServidor(url, processo) {
  const limite = Date.now() + TEMPO_LIMITE_MS;

  while (Date.now() < limite) {
    if (encerrou(processo)) {
      throw new Error("O servidor encerrou antes de ficar pronto.");
    }

    try {
      // Qualquer resposta serve: o status é verificado pelos testes.
      await fetch(url, { signal: AbortSignal.timeout(5000) });
      return;
    } catch {
      await esperar(200);
    }
  }

  throw new Error(`O servidor não respondeu em ${TEMPO_LIMITE_MS / 1000}s.`);
}

async function esperarBanco() {
  const limite = Date.now() + TEMPO_LIMITE_MS;

  while (Date.now() < limite) {
    const cliente = new Client({
      host: process.env.POSTGRES_HOST,
      port: Number(process.env.POSTGRES_PORT),
      user: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_DB,
    });

    try {
      await cliente.connect();
      await cliente.query("SELECT 1;");
      return;
    } catch {
      await esperar(200);
    } finally {
      await cliente.end().catch(() => {});
    }
  }

  throw new Error(`O banco não respondeu em ${TEMPO_LIMITE_MS / 1000}s.`);
}

export default async function setup(projeto) {
  // O servidor roda em modo produção, que não carrega o .env.development:
  // as credenciais do banco local são repassadas pelo ambiente do processo.
  process.loadEnvFile(".env.development");
  await esperarBanco();

  const [codigo] = await once(executarNext("build"), "exit");

  if (codigo !== 0) {
    throw new Error("O build falhou.");
  }

  const porta = await buscarPortaLivre();
  const url = `http://127.0.0.1:${porta}`;
  const servidor = executarNext("start", "-H", "127.0.0.1", "-p", `${porta}`);

  try {
    await esperarServidor(url, servidor);
  } catch (erro) {
    // O Vitest não chama o teardown quando o setup falha.
    await desligar(servidor);
    throw erro;
  }

  projeto.provide("url", url);

  return () => desligar(servidor);
}

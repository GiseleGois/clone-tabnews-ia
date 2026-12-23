import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: "./tests/servidor.mjs",
    expect: {
      // Falha o teste que termina sem executar nenhum expect.
      requireAssertions: true,
    },
  },
});

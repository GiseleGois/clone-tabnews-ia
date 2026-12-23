import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

const semMocks =
  "Os testes não usam mocks: acesse o servidor e o banco de verdade (veja o AGENTS.md).";

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    files: ["tests/**/*.test.js"],
    ...vitest.configs.recommended,
    rules: {
      ...vitest.configs.recommended.rules,
      "vitest/no-restricted-vi-methods": [
        "error",
        Object.fromEntries(
          [
            "fn",
            "spyOn",
            "mock",
            "doMock",
            "unmock",
            "doUnmock",
            "mocked",
            "mockObject",
            "importMock",
            "hoisted",
            "stubGlobal",
            "stubEnv",
            "useFakeTimers",
            "setSystemTime",
          ].map((metodo) => [metodo, semMocks]),
        ),
      ],
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;

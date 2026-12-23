import { expect, test, vi } from "vitest";

const variavelNaoUsada = "erro proposital";

test("usa um mock", () => {
  const funcaoFalsa = vi.fn();
  funcaoFalsa();

  expect(funcaoFalsa).toHaveBeenCalledOnce();
});

test("tem um expect que nunca é executado", () => {
  [].forEach((item) => {
    expect(item).toBeDefined();
  });
});

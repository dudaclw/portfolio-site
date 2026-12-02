import { test } from "node:test";
import assert from "node:assert/strict";
import { scrambleFrame } from "./scramble.ts";

test("p=1 devolve o texto", () => assert.equal(scrambleFrame("Olá mundo", 1), "Olá mundo"));
test("p=0 mantém tamanho e espaços", () => {
  const out = scrambleFrame("ab cd", 0, () => 0);
  assert.equal(out, "!! !!");
});
test("p=0.5 fixa a primeira metade", () => assert.equal(scrambleFrame("abcd", 0.5, () => 0), "ab!!"));

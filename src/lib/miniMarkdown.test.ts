import { test } from "node:test";
import assert from "node:assert/strict";
import { parseMarkdown } from "./miniMarkdown.ts";

test("blocos e marcações dentro da linha", () => {
  assert.deepEqual(parseMarkdown("# Ideias\n\n- um **forte** e *leve*\ntexto com `code`"), [
    { t: "h1", v: [{ t: "text", v: "Ideias" }] },
    { t: "li", v: [{ t: "text", v: "um " }, { t: "b", v: "forte" }, { t: "text", v: " e " }, { t: "i", v: "leve" }] },
    { t: "p", v: [{ t: "text", v: "texto com " }, { t: "code", v: "code" }] },
  ]);
});

test("## vira h2, não h1", () => {
  assert.equal(parseMarkdown("## Sub")[0].t, "h2");
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { buildBriefing } from "./briefing.ts";

test("monta a mensagem completa, com acentos", () => {
  const msg = buildBriefing("Eduarda", { nome: " Ana ", negocio: "Café São João", tipo: "Restaurante", temSite: "Não", itens: ["Cardápio digital", "Agendamento/reservas"], obs: "Até março" });
  assert.equal(msg, "Olá, Eduarda! Sou Ana, do Café São João (Restaurante).\nAinda não tenho site.\nPreciso de: Cardápio digital, Agendamento/reservas.\nObservações: Até março");
  assert.ok(decodeURIComponent(encodeURIComponent(msg)) === msg);
});

test("omite linhas vazias", () => {
  const msg = buildBriefing("Eduarda", { nome: "Ana", negocio: "X", tipo: "Outro", temSite: "", itens: [], obs: "  " });
  assert.equal(msg, "Olá, Eduarda! Sou Ana, do X (Outro).");
});

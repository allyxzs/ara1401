import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DICIONARIOS, paginaHtml } from "../src/pagina.ts";

test("en/pt/es dictionaries share the exact same key set", () => {
  const en = Object.keys(DICIONARIOS.en).sort();
  assert.deepEqual(Object.keys(DICIONARIOS.pt).sort(), en);
  assert.deepEqual(Object.keys(DICIONARIOS.es).sort(), en);
  assert.ok(en.length >= 30, `only ${en.length} keys`);
  for (const lang of ["en", "pt", "es"] as const)
    for (const k of en) assert.ok(DICIONARIOS[lang][k as keyof typeof DICIONARIOS.en].length > 0, `${lang}.${k} empty`);
});

test("page has the EN/PT/ES selector, localStorage and English default", () => {
  const html = paginaHtml();
  for (const lang of ["en", "pt", "es"]) assert.match(html, new RegExp(`data-lang="${lang}"`));
  assert.match(html, /localStorage\.getItem\("ara1401-lang"\) \|\| "en"/);
  assert.match(html, /localStorage\.setItem\("ara1401-lang"/);
  assert.match(html, /<html lang="en">/);
  assert.match(html, /#e2e8f0/); // assigned accent
  assert.doesNotMatch(html, /https?:\/\/(?!127\.0\.0\.1)/); // no CDN / external network
});

test("the three READMEs exist and link to each other at the top", () => {
  const en = readFileSync(new URL("../README.md", import.meta.url), "utf-8");
  const pt = readFileSync(new URL("../README.pt-BR.md", import.meta.url), "utf-8");
  const es = readFileSync(new URL("../README.es.md", import.meta.url), "utf-8");
  assert.match(en, /README\.pt-BR\.md/); assert.match(en, /README\.es\.md/);
  assert.match(pt, /\(README\.md\)/); assert.match(pt, /README\.es\.md/);
  assert.match(es, /\(README\.md\)/); assert.match(es, /README\.pt-BR\.md/);
  for (const doc of [en, pt, es]) {
    assert.match(doc, /assets\/demo\.gif/);
    assert.match(doc, /assets\/print\.png/);
    assert.match(doc, /assets\/grafico\.svg/);
    assert.match(doc, /14010/);
  }
  assert.match(en, /Moon Phase Planner/);
  assert.match(pt, /Planejador de Fases da Lua/);
  assert.match(es, /Planificador de Fases Lunares/);
});

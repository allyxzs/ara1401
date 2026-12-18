import { test } from "node:test";
import assert from "node:assert/strict";
import {
  planejar, calendarioMes, idadeLua, iluminacaoPct, faseDaIdade,
  MES_SINODICO, LUA_NOVA_REF_MS, ErroLua,
} from "../src/lua.ts";
import { executarDemo, relatorioDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("reference new moon has age ~0 and 0% illumination", () => {
  assert.ok(idadeLua(LUA_NOVA_REF_MS) < 0.001);
  assert.equal(iluminacaoPct(0), 0);
  assert.equal(faseDaIdade(0), "new");
});

test("half a synodic month later is full and ~100% lit", () => {
  const idade = idadeLua(LUA_NOVA_REF_MS + (MES_SINODICO / 2) * 86_400_000);
  assert.ok(Math.abs(idade - MES_SINODICO / 2) < 0.001);
  assert.ok(iluminacaoPct(idade) > 99.9);
  assert.equal(faseDaIdade(idade), "full");
});

test("quarters are ~50% lit with the right phase names", () => {
  assert.ok(Math.abs(iluminacaoPct(MES_SINODICO / 4) - 50) < 0.2);
  assert.equal(faseDaIdade(MES_SINODICO / 4), "first-quarter");
  assert.equal(faseDaIdade((3 * MES_SINODICO) / 4), "last-quarter");
});

test("demo date 2026-12-18 is first-quarter segment, ~67% lit", () => {
  const p = executarDemo();
  assert.equal(p.date, "2026-12-18");
  assert.equal(p.phase, "first-quarter");
  assert.equal(p.waxing, true);
  assert.ok(p.illuminationPct > 60 && p.illuminationPct < 75, String(p.illuminationPct));
  assert.ok(p.ageDays > 8 && p.ageDays < 10, String(p.ageDays));
  assert.equal(p.viewing.code, "afternoon-evening");
});

test("next full/new moons are in the future and ordered by the cycle", () => {
  const p = executarDemo();
  assert.ok(p.daysToFullMoon > 0 && p.daysToFullMoon < MES_SINODICO);
  assert.ok(p.daysToNewMoon > p.daysToFullMoon); // waxing: full comes first
  assert.ok(p.nextFullMoon > "2026-12-18" && p.nextNewMoon > p.nextFullMoon);
  const cheia = planejar({ date: p.nextFullMoon.slice(0, 10) });
  assert.ok(cheia.illuminationPct > 97, String(cheia.illuminationPct));
});

test("calendar covers the whole month and illumination rises then falls", () => {
  const dias = calendarioMes(2026, 12);
  assert.equal(dias.length, 31);
  assert.equal(dias[0].date, "2026-12-01");
  assert.equal(dias[30].date, "2026-12-31");
  const max = Math.max(...dias.map((d) => d.illuminationPct));
  assert.ok(max > 97); // a full moon happens inside December 2026
  for (const d of dias) assert.ok(d.illuminationPct >= 0 && d.illuminationPct <= 100);
  assert.equal(calendarioMes(2024, 2).length, 29); // leap year
});

test("year/month override picks another calendar month", () => {
  const p = planejar({ date: "2026-12-18", year: 2027, month: 1 });
  assert.equal(p.calendar.year, 2027);
  assert.equal(p.calendar.days.length, 31);
  assert.equal(p.calendar.days[0].date, "2027-01-01");
});

test("invalid input is rejected with ErroLua", () => {
  assert.throws(() => planejar({}), ErroLua);
  assert.throws(() => planejar({ date: "18/12/2026" }), ErroLua);
  assert.throws(() => planejar({ date: "2026-02-30" }), ErroLua);
  assert.throws(() => planejar({ date: "2026-12-18", month: 13 }), ErroLua);
  assert.throws(() => planejar(null), ErroLua);
});

test("demo is deterministic and the report speaks 3 languages", () => {
  assert.deepEqual(executarDemo(), executarDemo());
  assert.match(relatorioDemo(executarDemo(), "en"), /First Quarter/);
  assert.match(relatorioDemo(executarDemo(), "pt"), /Quarto Crescente/);
  assert.match(relatorioDemo(executarDemo(), "es"), /Cuarto Creciente/);
});

test("grafico is a deterministic SVG with the phase marks", () => {
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.match(svg, /^<svg /);
  assert.match(svg, /First Quarter/);
  assert.match(svg, /#e2e8f0/);
});

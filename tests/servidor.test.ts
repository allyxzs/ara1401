import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let base: string;

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  base = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health identifies the agent and port", async () => {
  const r = await fetch(`${base}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1401", porta: 14010 });
});

test("GET /api/demo returns the fixed-date plan", async () => {
  const r = await fetch(`${base}/api/demo`);
  assert.equal(r.status, 200);
  const d = await r.json() as { date: string; phase: string; calendar: { days: unknown[] } };
  assert.equal(d.date, "2026-12-18");
  assert.equal(d.phase, "first-quarter");
  assert.equal(d.calendar.days.length, 31);
});

test("POST /api/plan plans a date and rejects bad input", async () => {
  const ok = await fetch(`${base}/api/plan`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ date: "2025-01-13" }),
  });
  assert.equal(ok.status, 200);
  const d = await ok.json() as { illuminationPct: number };
  assert.ok(d.illuminationPct > 95); // near the January 2025 full moon

  const bad = await fetch(`${base}/api/plan`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ date: "tomorrow" }),
  });
  assert.equal(bad.status, 400);
});

test("GET / serves the trilingual dial page; unknown routes 404", async () => {
  const r = await fetch(`${base}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.match(html, /ARA 1401/);
  assert.match(html, /data-lang="pt"/);
  const nf = await fetch(`${base}/nope`);
  assert.equal(nf.status, 404);
});

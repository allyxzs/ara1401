# Changelog

## 1.0.0 — 2026-12-18

- First release: Moon Phase Planner (ARA 1401), family 14xx
  Space / Sky / Frontiers.
- Mean lunar phase from the synodic month (29.530588853 days) and the
  known new moon of 2000-01-06 18:14 UTC: moon age, illumination %,
  the eight phases, next full/new moons, a month calendar and the best
  viewing window per phase.
- CLI `demo` / `plan exemplo/consulta.json` / `grafico` / `serve` /
  `--version`, with `--json` and `--lang en|pt|es` on reports.
- Local API on 127.0.0.1:14010 (`/api/health`, `/api/demo`,
  `POST /api/plan`) and a trilingual lunar disc dial page (EN default,
  PT, ES) with a saved language preference.
- Deterministic demo (fixed date 2026-12-18) and chart.

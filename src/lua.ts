// lua.ts — core of ARA 1401 Moon Phase Planner.
// Mean lunar phase from a known new moon and the synodic month.
// This is an astronomical approximation (mean motion): good to a few
// hours for phase timing, not an ephemeris. No network, no data files.

export class ErroLua extends Error {}

export const MES_SINODICO = 29.530588853; // days
// Reference new moon: 2000-01-06 18:14 UTC.
export const LUA_NOVA_REF_MS = Date.UTC(2000, 0, 6, 18, 14);
const DIA_MS = 86_400_000;

export const FASES = [
  "new",
  "waxing-crescent",
  "first-quarter",
  "waxing-gibbous",
  "full",
  "waning-gibbous",
  "last-quarter",
  "waning-crescent",
] as const;
export type Fase = (typeof FASES)[number];

export type JanelaCodigo =
  | "dark-sky"
  | "evening"
  | "afternoon-evening"
  | "evening-night"
  | "all-night"
  | "late-night"
  | "after-midnight"
  | "dawn";

export interface Janela {
  code: JanelaCodigo;
  /** Rough local-time hint, e.g. "19:00–23:00". Varies with place/season. */
  approxLocal: string;
}

const JANELAS: Record<Fase, Janela> = {
  "new": { code: "dark-sky", approxLocal: "all night (dark sky)" },
  "waxing-crescent": { code: "evening", approxLocal: "19:00–22:00" },
  "first-quarter": { code: "afternoon-evening", approxLocal: "15:00–00:00" },
  "waxing-gibbous": { code: "evening-night", approxLocal: "18:00–03:00" },
  "full": { code: "all-night", approxLocal: "18:00–06:00" },
  "waning-gibbous": { code: "late-night", approxLocal: "21:00–06:00" },
  "last-quarter": { code: "after-midnight", approxLocal: "00:00–12:00" },
  "waning-crescent": { code: "dawn", approxLocal: "03:00–06:00" },
};

export interface DiaLua {
  date: string; // YYYY-MM-DD (computed at 12:00 UTC)
  ageDays: number;
  illuminationPct: number;
  phase: Fase;
  waxing: boolean;
}

export interface PlanoLua {
  date: string;
  ageDays: number;
  illuminationPct: number;
  phase: Fase;
  waxing: boolean;
  cyclePct: number; // 0–100 through the synodic month
  nextFullMoon: string; // ISO instant (UTC)
  nextNewMoon: string; // ISO instant (UTC)
  daysToFullMoon: number;
  daysToNewMoon: number;
  viewing: Janela;
  calendar: { year: number; month: number; days: DiaLua[] };
}

function arred(n: number, casas = 2): number {
  const f = 10 ** casas;
  return Math.round(n * f) / f;
}

/** Moon age in days (0 = new moon) for an instant. */
export function idadeLua(ms: number): number {
  const dias = (ms - LUA_NOVA_REF_MS) / DIA_MS;
  const idade = dias % MES_SINODICO;
  return idade < 0 ? idade + MES_SINODICO : idade;
}

export function iluminacaoPct(idade: number): number {
  return arred(((1 - Math.cos((2 * Math.PI * idade) / MES_SINODICO)) / 2) * 100, 1);
}

export function faseDaIdade(idade: number): Fase {
  const idx = Math.floor(((idade / MES_SINODICO) * 8 + 0.5) % 8);
  return FASES[idx];
}

function parseData(valor: unknown, campo: string): { texto: string; ms: number } {
  if (typeof valor !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(valor))
    throw new ErroLua(`${campo} must be a date string YYYY-MM-DD`);
  const [a, m, d] = valor.split("-").map(Number);
  const ms = Date.UTC(a, m - 1, d, 12); // noon UTC keeps the calendar day stable
  const dt = new Date(ms);
  if (dt.getUTCFullYear() !== a || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d)
    throw new ErroLua(`${campo} is not a real calendar date: ${valor}`);
  return { texto: valor, ms };
}

function diaLua(texto: string, ms: number): DiaLua {
  const idade = idadeLua(ms);
  return {
    date: texto,
    ageDays: arred(idade),
    illuminationPct: iluminacaoPct(idade),
    phase: faseDaIdade(idade),
    waxing: idade < MES_SINODICO / 2,
  };
}

export function calendarioMes(ano: number, mes: number): DiaLua[] {
  if (!Number.isInteger(ano) || ano < 1900 || ano > 2200)
    throw new ErroLua("year must be an integer 1900..2200");
  if (!Number.isInteger(mes) || mes < 1 || mes > 12)
    throw new ErroLua("month must be an integer 1..12");
  const total = new Date(Date.UTC(ano, mes, 0)).getUTCDate();
  const dias: DiaLua[] = [];
  for (let d = 1; d <= total; d++) {
    const texto = `${ano}-${String(mes).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    dias.push(diaLua(texto, Date.UTC(ano, mes - 1, d, 12)));
  }
  return dias;
}

/**
 * Plan for one date. Input: {date:"YYYY-MM-DD", year?, month?} — year/month
 * pick the calendar month (default: the date's own month). A bare date
 * string is also accepted.
 */
export function planejar(entrada: unknown): PlanoLua {
  const obj: Record<string, unknown> =
    typeof entrada === "string" ? { date: entrada } :
    entrada && typeof entrada === "object" && !Array.isArray(entrada)
      ? (entrada as Record<string, unknown>) : {};
  if (Object.keys(obj).length === 0)
    throw new ErroLua('input must be {"date":"YYYY-MM-DD"} (year/month optional)');
  const { texto, ms } = parseData(obj.date, "date");
  const idade = idadeLua(ms);
  const fase = faseDaIdade(idade);
  const ateNova = MES_SINODICO - idade;
  const meia = MES_SINODICO / 2;
  const ateCheia = idade < meia ? meia - idade : MES_SINODICO - idade + meia;
  const ano = obj.year === undefined ? Number(texto.slice(0, 4)) : Number(obj.year);
  const mes = obj.month === undefined ? Number(texto.slice(5, 7)) : Number(obj.month);
  return {
    date: texto,
    ageDays: arred(idade),
    illuminationPct: iluminacaoPct(idade),
    phase: fase,
    waxing: idade < meia,
    cyclePct: arred((idade / MES_SINODICO) * 100, 1),
    nextFullMoon: new Date(ms + ateCheia * DIA_MS).toISOString(),
    nextNewMoon: new Date(ms + ateNova * DIA_MS).toISOString(),
    daysToFullMoon: arred(ateCheia),
    daysToNewMoon: arred(ateNova),
    viewing: JANELAS[fase],
    calendar: { year: ano, month: mes, days: calendarioMes(ano, mes) },
  };
}

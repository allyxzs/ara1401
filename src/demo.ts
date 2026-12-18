// demo.ts — deterministic offline demo + trilingual text report.
import { planejar } from "./lua.ts";
import type { PlanoLua } from "./lua.ts";

export const DATA_DEMO = "2026-12-18";
export type Idioma = "en" | "pt" | "es";

export function executarDemo(): PlanoLua {
  return planejar({ date: DATA_DEMO });
}

const ROTULOS: Record<Idioma, Record<string, string>> = {
  en: {
    title: "Moon Phase Planner", demo: "demo (fixed date)", date: "Date",
    phase: "Phase", age: "Moon age", days: "days", illum: "Illumination",
    cycle: "Cycle", nextFull: "Next full moon", nextNew: "Next new moon",
    in: "in", viewing: "Best viewing", calendar: "Calendar",
    approx: "Mean-motion approximation; local times vary with place and season.",
    "phase_new": "New Moon", "phase_waxing-crescent": "Waxing Crescent",
    "phase_first-quarter": "First Quarter", "phase_waxing-gibbous": "Waxing Gibbous",
    "phase_full": "Full Moon", "phase_waning-gibbous": "Waning Gibbous",
    "phase_last-quarter": "Last Quarter", "phase_waning-crescent": "Waning Crescent",
    "view_dark-sky": "dark sky all night — best for stars and Milky Way",
    "view_evening": "early evening, low in the west after sunset",
    "view_afternoon-evening": "afternoon into the evening, sets around midnight",
    "view_evening-night": "evening into the night, bright and high",
    "view_all-night": "all night, rises at sunset and sets at sunrise",
    "view_late-night": "late evening through dawn",
    "view_after-midnight": "after midnight into the morning",
    "view_dawn": "before dawn, low in the east",
  },
  pt: {
    title: "Planejador de Fases da Lua", demo: "demo (data fixa)", date: "Data",
    phase: "Fase", age: "Idade da Lua", days: "dias", illum: "Iluminação",
    cycle: "Ciclo", nextFull: "Próxima lua cheia", nextNew: "Próxima lua nova",
    in: "em", viewing: "Melhor observação", calendar: "Calendário",
    approx: "Aproximação por movimento médio; horários locais variam com lugar e estação.",
    "phase_new": "Lua Nova", "phase_waxing-crescent": "Crescente",
    "phase_first-quarter": "Quarto Crescente", "phase_waxing-gibbous": "Gibosa Crescente",
    "phase_full": "Lua Cheia", "phase_waning-gibbous": "Gibosa Minguante",
    "phase_last-quarter": "Quarto Minguante", "phase_waning-crescent": "Minguante",
    "view_dark-sky": "céu escuro a noite toda — ideal para estrelas e Via Láctea",
    "view_evening": "início da noite, baixa no oeste após o pôr do sol",
    "view_afternoon-evening": "da tarde até a noite, se põe perto da meia-noite",
    "view_evening-night": "da noite adentro, brilhante e alta",
    "view_all-night": "a noite toda, nasce ao pôr do sol e se põe ao amanhecer",
    "view_late-night": "do fim da noite até o amanhecer",
    "view_after-midnight": "depois da meia-noite até a manhã",
    "view_dawn": "antes do amanhecer, baixa no leste",
  },
  es: {
    title: "Planificador de Fases Lunares", demo: "demo (fecha fija)", date: "Fecha",
    phase: "Fase", age: "Edad de la Luna", days: "días", illum: "Iluminación",
    cycle: "Ciclo", nextFull: "Próxima luna llena", nextNew: "Próxima luna nueva",
    in: "en", viewing: "Mejor observación", calendar: "Calendario",
    approx: "Aproximación por movimiento medio; los horarios locales varían con el lugar y la estación.",
    "phase_new": "Luna Nueva", "phase_waxing-crescent": "Creciente",
    "phase_first-quarter": "Cuarto Creciente", "phase_waxing-gibbous": "Gibosa Creciente",
    "phase_full": "Luna Llena", "phase_waning-gibbous": "Gibosa Menguante",
    "phase_last-quarter": "Cuarto Menguante", "phase_waning-crescent": "Menguante",
    "view_dark-sky": "cielo oscuro toda la noche — ideal para estrellas y la Vía Láctea",
    "view_evening": "al anochecer, baja en el oeste tras la puesta del sol",
    "view_afternoon-evening": "de la tarde a la noche, se pone cerca de medianoche",
    "view_evening-night": "de la noche en adelante, brillante y alta",
    "view_all-night": "toda la noche, sale al atardecer y se pone al amanecer",
    "view_late-night": "desde el final de la noche hasta el amanecer",
    "view_after-midnight": "después de medianoche hasta la mañana",
    "view_dawn": "antes del amanecer, baja en el este",
  },
};

export function relatorio(p: PlanoLua, idioma: Idioma = "en", rotulo?: string): string {
  const t = ROTULOS[idioma];
  const linhas = [
    `ARA 1401 · ${t.title}${rotulo ? ` — ${rotulo}` : ""}`,
    `${t.date}: ${p.date} · ${t.phase}: ${t["phase_" + p.phase]}`,
    `${t.age}: ${p.ageDays} ${t.days} · ${t.illum}: ${p.illuminationPct}% · ${t.cycle}: ${p.cyclePct}%`,
    `${t.nextFull}: ${p.nextFullMoon.slice(0, 10)} (${t.in} ${p.daysToFullMoon} ${t.days})`,
    `${t.nextNew}: ${p.nextNewMoon.slice(0, 10)} (${t.in} ${p.daysToNewMoon} ${t.days})`,
    `${t.viewing}: ${t["view_" + p.viewing.code]} (${p.viewing.approxLocal})`,
    "",
    `${t.calendar} ${p.calendar.year}-${String(p.calendar.month).padStart(2, "0")} (day: illumination% phase):`,
  ];
  const celulas = p.calendar.days.map(
    (d) => `${d.date.slice(8)}:${String(Math.round(d.illuminationPct)).padStart(3)}%`,
  );
  for (let i = 0; i < celulas.length; i += 7) linhas.push("  " + celulas.slice(i, i + 7).join("  "));
  linhas.push("", t.approx);
  return linhas.join("\n") + "\n";
}

export function relatorioDemo(p: PlanoLua, idioma: Idioma = "en"): string {
  return relatorio(p, idioma, ROTULOS[idioma].demo);
}

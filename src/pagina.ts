// pagina.ts — trilingual lunar disc dial page (EN default, PT, ES).
// Every UI string comes from DICIONARIOS; all three languages share the
// exact same key set (enforced by tests/i18n.test.ts). Preference is
// saved in localStorage; English is the default with no saved choice.

export const DICIONARIOS = {
  en: {
    title: "Moon Phase Planner",
    subtitle: "A lunar disc dial for any date: phase, illumination, moon age, next full and new moons, a month calendar and the best viewing window.",
    dial: "Lunar disc dial · local only",
    illumination: "Illumination", age: "Moon age", days: "days", cycle: "Cycle",
    nextFull: "Next full moon", nextNew: "Next new moon", inDays: "in {n} days",
    viewing: "Best viewing window", calendar: "Month calendar",
    pickTitle: "Plan another date", pickHint: "Pick a date; the dial, calendar and windows recompute on this machine.",
    fDate: "Date", plan: "Plan this date", loadDemo: "Back to demo date",
    loading: "Reading the dial…", error: "Could not plan that date. Check it and try again.",
    waxing: "Waxing", waning: "Waning",
    "phase_new": "New Moon", "phase_waxing-crescent": "Waxing Crescent",
    "phase_first-quarter": "First Quarter", "phase_waxing-gibbous": "Waxing Gibbous",
    "phase_full": "Full Moon", "phase_waning-gibbous": "Waning Gibbous",
    "phase_last-quarter": "Last Quarter", "phase_waning-crescent": "Waning Crescent",
    "view_dark-sky": "Dark sky all night — best for stars and the Milky Way",
    "view_evening": "Early evening, low in the west after sunset",
    "view_afternoon-evening": "Afternoon into the evening, sets around midnight",
    "view_evening-night": "Evening into the night, bright and high",
    "view_all-night": "All night — rises at sunset, sets at sunrise",
    "view_late-night": "Late evening through dawn",
    "view_after-midnight": "After midnight into the morning",
    "view_dawn": "Before dawn, low in the east",
    approxLocal: "rough local time",
    limits: "Honest limits: mean-motion approximation (synodic month of 29.530588853 days from a known new moon). Phase timing can differ from an official ephemeris by a few hours, and moonrise/moonset depend on your place, horizon and season — the viewing windows are guidance, not a timetable.",
    footer: "ARA 1401 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
  },
  pt: {
    title: "Planejador de Fases da Lua",
    subtitle: "Um disco lunar graduado para qualquer data: fase, iluminação, idade da Lua, próximas luas cheia e nova, calendário do mês e a melhor janela de observação.",
    dial: "Disco lunar graduado · só local",
    illumination: "Iluminação", age: "Idade da Lua", days: "dias", cycle: "Ciclo",
    nextFull: "Próxima lua cheia", nextNew: "Próxima lua nova", inDays: "em {n} dias",
    viewing: "Melhor janela de observação", calendar: "Calendário do mês",
    pickTitle: "Planejar outra data", pickHint: "Escolha uma data; o disco, o calendário e as janelas recalculam nesta máquina.",
    fDate: "Data", plan: "Planejar esta data", loadDemo: "Voltar à data da demo",
    loading: "Lendo o disco…", error: "Não foi possível planejar essa data. Confira e tente de novo.",
    waxing: "Crescente", waning: "Minguante",
    "phase_new": "Lua Nova", "phase_waxing-crescent": "Crescente",
    "phase_first-quarter": "Quarto Crescente", "phase_waxing-gibbous": "Gibosa Crescente",
    "phase_full": "Lua Cheia", "phase_waning-gibbous": "Gibosa Minguante",
    "phase_last-quarter": "Quarto Minguante", "phase_waning-crescent": "Minguante",
    "view_dark-sky": "Céu escuro a noite toda — ideal para estrelas e Via Láctea",
    "view_evening": "Início da noite, baixa no oeste após o pôr do sol",
    "view_afternoon-evening": "Da tarde até a noite, se põe perto da meia-noite",
    "view_evening-night": "Da noite adentro, brilhante e alta",
    "view_all-night": "A noite toda — nasce ao pôr do sol, se põe ao amanhecer",
    "view_late-night": "Do fim da noite até o amanhecer",
    "view_after-midnight": "Depois da meia-noite até a manhã",
    "view_dawn": "Antes do amanhecer, baixa no leste",
    approxLocal: "horário local aproximado",
    limits: "Limites honestos: aproximação por movimento médio (mês sinódico de 29,530588853 dias a partir de uma lua nova conhecida). O instante da fase pode diferir de uma efeméride oficial por algumas horas, e o nascer/pôr da Lua dependem do seu lugar, horizonte e estação — as janelas são orientação, não tabela de horários.",
    footer: "ARA 1401 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
  },
  es: {
    title: "Planificador de Fases Lunares",
    subtitle: "Un disco lunar graduado para cualquier fecha: fase, iluminación, edad de la Luna, próximas lunas llena y nueva, calendario del mes y la mejor ventana de observación.",
    dial: "Disco lunar graduado · solo local",
    illumination: "Iluminación", age: "Edad de la Luna", days: "días", cycle: "Ciclo",
    nextFull: "Próxima luna llena", nextNew: "Próxima luna nueva", inDays: "en {n} días",
    viewing: "Mejor ventana de observación", calendar: "Calendario del mes",
    pickTitle: "Planificar otra fecha", pickHint: "Elige una fecha; el disco, el calendario y las ventanas se recalculan en esta máquina.",
    fDate: "Fecha", plan: "Planificar esta fecha", loadDemo: "Volver a la fecha de la demo",
    loading: "Leyendo el disco…", error: "No se pudo planificar esa fecha. Revísala e inténtalo de nuevo.",
    waxing: "Creciente", waning: "Menguante",
    "phase_new": "Luna Nueva", "phase_waxing-crescent": "Creciente",
    "phase_first-quarter": "Cuarto Creciente", "phase_waxing-gibbous": "Gibosa Creciente",
    "phase_full": "Luna Llena", "phase_waning-gibbous": "Gibosa Menguante",
    "phase_last-quarter": "Cuarto Menguante", "phase_waning-crescent": "Menguante",
    "view_dark-sky": "Cielo oscuro toda la noche — ideal para estrellas y la Vía Láctea",
    "view_evening": "Al anochecer, baja en el oeste tras la puesta del sol",
    "view_afternoon-evening": "De la tarde a la noche, se pone cerca de medianoche",
    "view_evening-night": "De la noche en adelante, brillante y alta",
    "view_all-night": "Toda la noche — sale al atardecer, se pone al amanecer",
    "view_late-night": "Desde el final de la noche hasta el amanecer",
    "view_after-midnight": "Después de medianoche hasta la mañana",
    "view_dawn": "Antes del amanecer, baja en el este",
    approxLocal: "hora local aproximada",
    limits: "Límites honestos: aproximación por movimiento medio (mes sinódico de 29,530588853 días desde una luna nueva conocida). El instante de la fase puede diferir de una efeméride oficial por algunas horas, y la salida/puesta de la Luna dependen de tu lugar, horizonte y estación — las ventanas son orientación, no un horario.",
    footer: "ARA 1401 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
  },
} as const;

export type Idioma = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18nJson = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1401 · Moon Phase Planner</title>
<style>
:root{--bg:#070b14;--panel:rgba(15,23,42,.72);--panel2:rgba(30,41,59,.55);--line:#334155;--moon:#e2e8f0;--muted:#94a3b8;--dim:#64748b;--gold:#fbbf24}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(900px 520px at 82% -10%,#1e293b 0,transparent 60%),radial-gradient(720px 440px at -10% 34%,#0f172a 0,transparent 55%),var(--bg);color:var(--moon);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.wrap{max-width:1140px;margin:0 auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;justify-content:space-between}
h1{margin:0;font-size:clamp(28px,5vw,44px);letter-spacing:-.02em}h1 .n{color:var(--moon);text-shadow:0 0 26px rgba(226,232,240,.55)}
.sub{color:var(--muted);max-width:640px;margin:6px 0 0;line-height:1.45}
.pill{display:inline-block;margin-top:10px;padding:4px 12px;border:1px solid var(--line);border-radius:999px;color:var(--moon);font-size:12.5px;background:var(--panel)}
.langs{display:flex;gap:6px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:var(--muted);padding:7px 16px;border-radius:999px;font-weight:700;cursor:pointer;font-size:14px}
.langs button.on{background:var(--moon);color:#0f172a}
.hero{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:16px;margin:26px 0 16px;align-items:stretch}
.dialcard{background:linear-gradient(165deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:26px;padding:20px;display:flex;flex-direction:column;align-items:center;gap:6px;backdrop-filter:blur(8px)}
.dial{width:min(78vw,340px);height:auto;filter:drop-shadow(0 0 34px rgba(226,232,240,.22))}
.phasename{font-size:clamp(24px,4vw,34px);font-weight:850;text-align:center;line-height:1.1}
.dateline{color:var(--muted);font-size:14px}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:14px}
.stat{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:16px 18px;backdrop-filter:blur(8px)}
.stat .v{font-size:36px;font-weight:850;line-height:1.05;overflow-wrap:anywhere}
.stat .k{color:var(--muted);font-size:13px;margin-top:6px}
.stat .s{color:var(--dim);font-size:12.5px;margin-top:3px}
.viewcard{background:linear-gradient(120deg,rgba(226,232,240,.14),var(--panel));border:1px solid var(--line);border-radius:20px;padding:18px;margin:16px 0}
.viewcard .k{color:var(--muted);font-size:13px;text-transform:uppercase;letter-spacing:.1em}
.viewcard .v{font-size:clamp(19px,3vw,25px);font-weight:800;margin-top:6px;line-height:1.3}
.viewcard .s{color:var(--muted);margin-top:5px}
h2{font-size:20px;margin:26px 0 12px}
.cal{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,104px),1fr));gap:10px}
.day{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:10px 8px;text-align:center}
.day.sel{border-color:var(--moon);box-shadow:0 0 0 1px var(--moon),0 0 18px rgba(226,232,240,.25)}
.day .d{font-weight:800;font-size:15px}
.day svg{width:40px;height:40px;display:block;margin:6px auto 4px}
.day .p{color:var(--muted);font-size:12px}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:18px}
form{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end}
label{font-size:13px;color:var(--muted);display:flex;flex-direction:column;gap:5px;flex:1 1 200px}
input{background:#0b1220;border:1px solid var(--line);border-radius:12px;color:var(--moon);padding:10px 12px;font-size:15px;width:100%;color-scheme:dark}
.btn{background:var(--moon);color:#0f172a;border:0;border-radius:999px;padding:11px 22px;font-weight:800;cursor:pointer;font-size:15px}
.btn.ghost{background:transparent;color:var(--moon);border:1px solid var(--line)}
.muted{color:var(--muted)}footer{margin-top:30px;color:var(--muted);font-size:13px;line-height:1.6}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div>
    <h1><span class="n">ARA 1401</span> · <span data-i18n="title"></span></h1>
    <p class="sub" data-i18n="subtitle"></p>
    <span class="pill" data-i18n="dial"></span>
  </div>
  <nav class="langs" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="pt">PT</button>
    <button type="button" data-lang="es">ES</button>
  </nav>
</header>

<section class="hero">
  <div class="dialcard">
    <svg class="dial" id="dial" viewBox="0 0 360 360" role="img" aria-label="Moon phase dial"></svg>
    <div class="phasename" id="phasename"></div>
    <div class="dateline" id="dateline"></div>
  </div>
  <div>
    <div class="stats" id="stats"><p class="muted" data-i18n="loading"></p></div>
    <div class="viewcard" id="viewcard"></div>
  </div>
</section>

<h2><span data-i18n="calendar"></span> · <span id="calmonth"></span></h2>
<div class="cal" id="cal"></div>

<h2 data-i18n="pickTitle"></h2>
<div class="panel">
  <p class="muted" data-i18n="pickHint"></p>
  <form id="form">
    <label><span data-i18n="fDate"></span><input id="f-date" type="date" value="2026-12-18" required></label>
    <button class="btn" type="submit" data-i18n="plan"></button>
    <button class="btn ghost" id="demo" type="button" data-i18n="loadDemo"></button>
  </form>
  <p class="muted" id="msg" aria-live="polite"></p>
</div>

<footer><p data-i18n="limits"></p><p data-i18n="footer"></p></footer>
</div>
<script id="i18n-data" type="application/json">${i18nJson}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1401-lang") || "en";
if (!I18N[lang]) lang = "en";
var plan = null;
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
// Lit part of the disc: outer semicircle on the lit side + terminator ellipse.
function moonPath(cx, cy, r, illumPct, waxing){
  var k = Math.cos(Math.PI * (illumPct / 100)); // 1 at new, -1 at full
  var rx = Math.max(0.01, Math.abs(k) * r).toFixed(2);
  var litRight = waxing;
  var sweepOuter = litRight ? 1 : 0;
  var sweepTerm = (illumPct < 50) === litRight ? 0 : 1;
  var top = cx + " " + (cy - r), bot = cx + " " + (cy + r);
  return "M " + top + " A " + r + " " + r + " 0 0 " + sweepOuter + " " + bot +
         " A " + rx + " " + r + " 0 0 " + sweepTerm + " " + top + " Z";
}
function miniMoon(illumPct, waxing){
  return '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="#1e293b" stroke="#334155"/>' +
    '<path d="' + moonPath(20, 20, 16, illumPct, waxing) + '" fill="#e2e8f0"/></svg>';
}
function drawDial(){
  var cx = 180, cy = 180, r = 128, parts = [];
  for (var i = 0; i < 60; i++){
    var a = (i / 60) * Math.PI * 2, big = i % 5 === 0;
    var r1 = big ? 148 : 156, r2 = 166;
    parts.push('<line x1="' + (cx + r1 * Math.sin(a)).toFixed(1) + '" y1="' + (cy - r1 * Math.cos(a)).toFixed(1) +
      '" x2="' + (cx + r2 * Math.sin(a)).toFixed(1) + '" y2="' + (cy - r2 * Math.cos(a)).toFixed(1) +
      '" stroke="' + (big ? "#e2e8f0" : "#475569") + '" stroke-width="' + (big ? 2.4 : 1.2) + '"/>');
  }
  // needle at cycle position, from top clockwise
  parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 8) + '" fill="none" stroke="#334155"/>');
  parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#111c2e" stroke="#475569"/>');
  parts.push('<path d="' + moonPath(cx, cy, r, plan.illuminationPct, plan.waxing) + '" fill="#e2e8f0"/>');
  var na = (plan.cyclePct / 100) * Math.PI * 2;
  parts.push('<line x1="' + (cx + (r + 4) * Math.sin(na)).toFixed(1) + '" y1="' + (cy - (r + 4) * Math.cos(na)).toFixed(1) +
    '" x2="' + (cx + (r + 34) * Math.sin(na)).toFixed(1) + '" y2="' + (cy - (r + 34) * Math.cos(na)).toFixed(1) +
    '" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>');
  document.getElementById("dial").innerHTML = parts.join("");
}
function stat(v, k, s){
  return '<div class="stat"><div class="v">' + v + '</div><div class="k">' + k + '</div>' +
    (s ? '<div class="s">' + s + '</div>' : "") + '</div>';
}
function render(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1401 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
  if (!plan) return;
  drawDial();
  document.getElementById("phasename").textContent = t("phase_" + plan.phase);
  document.getElementById("dateline").textContent = plan.date + " · " + t(plan.waxing ? "waxing" : "waning");
  document.getElementById("stats").innerHTML =
    stat(plan.illuminationPct + "%", t("illumination")) +
    stat(plan.ageDays, t("age") + " (" + t("days") + ")") +
    stat(plan.cyclePct + "%", t("cycle")) +
    stat(esc(plan.nextFullMoon.slice(0, 10)), t("nextFull"), t("inDays").replace("{n}", plan.daysToFullMoon)) +
    stat(esc(plan.nextNewMoon.slice(0, 10)), t("nextNew"), t("inDays").replace("{n}", plan.daysToNewMoon));
  document.getElementById("viewcard").innerHTML =
    '<div class="k">' + t("viewing") + '</div><div class="v">' + t("view_" + plan.viewing.code) + '</div>' +
    '<div class="s">' + esc(plan.viewing.approxLocal) + ' · ' + t("approxLocal") + '</div>';
  document.getElementById("calmonth").textContent =
    plan.calendar.year + "-" + String(plan.calendar.month).padStart(2, "0");
  document.getElementById("cal").innerHTML = plan.calendar.days.map(function(d){
    return '<div class="day' + (d.date === plan.date ? " sel" : "") + '"><div class="d">' +
      d.date.slice(8) + '</div>' + miniMoon(d.illuminationPct, d.waxing) +
      '<div class="p">' + Math.round(d.illuminationPct) + '% · ' + t("phase_" + d.phase) + '</div></div>';
  }).join("");
}
function load(url, opts){
  fetch(url, opts).then(function(r){ return r.json().then(function(d){ if (!r.ok) throw new Error(d.error || "error"); return d; }); })
    .then(function(d){ plan = d; document.getElementById("msg").textContent = ""; render(); })
    .catch(function(){ document.getElementById("msg").textContent = t("error"); });
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){ lang = b.getAttribute("data-lang"); localStorage.setItem("ara1401-lang", lang); render(); });
});
document.getElementById("demo").addEventListener("click", function(){ load("/api/demo"); });
document.getElementById("form").addEventListener("submit", function(ev){
  ev.preventDefault();
  load("/api/plan", { method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ date: document.getElementById("f-date").value }) });
});
render(); load("/api/demo");
</script>
</body>
</html>
`;
}

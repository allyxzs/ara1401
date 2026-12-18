// main.ts — CLI of ARA 1401 Moon Phase Planner.
//
//   bin/ara1401 demo [--json] [--lang en|pt|es]
//   bin/ara1401 plan exemplo/consulta.json [--json] [--lang en|pt|es]
//   bin/ara1401 grafico [file.svg]
//   bin/ara1401 serve [--porta 14010]
//   bin/ara1401 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { planejar, ErroLua } from "./lua.ts";
import { executarDemo, relatorio, relatorioDemo } from "./demo.ts";
import type { Idioma } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1401 · Moon Phase Planner ${VERSAO}
A lunar disc dial for any date — local and private.

From a date it computes the mean moon phase (synodic month of
29.530588853 days from the known new moon of 2000-01-06 18:14 UTC):
moon age, illumination %, one of the eight phases, next full and new
moons, a calendar for the month and the best viewing window for that
phase. Approximation only: an official ephemeris can differ by a few
hours, and local moonrise/moonset depend on place and season.

Usage:
  ./bin/ara1401 demo                          offline demo (fixed date 2026-12-18)
  ./bin/ara1401 demo --json                   the same demo as JSON
  ./bin/ara1401 demo --lang pt                demo report in Portuguese (en|pt|es)
  ./bin/ara1401 plan exemplo/consulta.json    plan a date from a JSON file
  ./bin/ara1401 plan file.json --json         full plan as JSON
  ./bin/ara1401 grafico                       print assets/grafico.svg
  ./bin/ara1401 grafico out.svg               write the chart to out.svg
  ./bin/ara1401 serve                         dial page at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1401 --version                     version
  ./bin/ara1401 help                          this help

Input JSON: {"date":"YYYY-MM-DD"} with optional "year"/"month" to pick
the calendar month (default: the date's own month).
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

function idioma(args: string[]): Idioma {
  const v = opcao(args, "--lang") ?? "en";
  if (v !== "en" && v !== "pt" && v !== "es")
    throw new ErroLua("--lang must be en, pt or es");
  return v;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1401 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorioDemo(demo, idioma(rest)).trimEnd());
    } else if (cmd === "plan" || cmd === "planejar") {
      const file = rest.find((a) => !a.startsWith("--") && a !== opcao(rest, "--lang"));
      if (!file) throw new ErroLua("usage: ara1401 plan <consulta.json> [--json] [--lang en|pt|es]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroLua(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const plano = planejar(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(plano, null, 2) : relatorio(plano, idioma(rest), file).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroLua("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const codigo = main(process.argv.slice(2));
  if (process.argv[2] !== "serve") process.exit(codigo);
}

# ARA 1401 · Planejador de Fases da Lua

[English](README.md) · **Português** · [Español](README.es.md)

![Demonstração do ARA 1401 Planejador de Fases da Lua](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1401" width="96" align="left">

**Um disco lunar graduado para qualquer data — fase, iluminação,
idade da Lua, próximas luas cheia e nova, calendário do mês e a
melhor janela de observação, calculados localmente.**

O ARA 1401 é um calendário de fases da Lua com iluminação e melhores
janelas de observação. Dê uma data e ele calcula a fase média a
partir do mês sinódico (29,530588853 dias) e de uma lua nova conhecida
(2000-01-06 18:14 UTC): idade da Lua em dias, percentual iluminado,
uma das oito fases, quando caem as próximas luas cheia e nova, um
calendário dia a dia do mês e a janela de observação que combina com
a fase (céu escuro na lua nova, crescente no início da noite, lua
cheia a noite toda, minguante antes do amanhecer…). Tudo roda na sua
máquina: sem conta, sem telemetria, sem rede externa, zero
dependências (só a biblioteca padrão do Node 22+).

<br clear="left">

![Página do disco lunar graduado](assets/print.png)

## O que ele faz

- **Fase para qualquer data** — idade da Lua (0–29,53 dias),
  iluminação % a partir do ângulo de fase, crescente/minguante e uma
  das oito fases: Nova, Crescente, Quarto Crescente, Gibosa
  Crescente, Cheia, Gibosa Minguante, Quarto Minguante, Minguante.
- **Próximas luas cheia e nova** — instantes ISO (UTC) e a quantos
  dias estão.
- **Calendário do mês** — cada dia do mês com sua fase e iluminação,
  calculado às 12:00 UTC para o dia do calendário ficar estável.
- **Melhor janela de observação** — recomendação em linguagem simples
  por fase, com horário local aproximado (início da noite, noite
  toda, depois da meia-noite, amanhecer, céu escuro…).
- **Página do disco lunar trilíngue** — interface completa em inglês
  (padrão), português e espanhol, com seletor EN/PT/ES visível e
  preferência salva em `localStorage`. O herói é um disco lunar grande
  com a sombra da fase e um anel graduado com agulha na posição do
  ciclo; escolha outra data e tudo recalcula.

![Iluminação ao longo de um mês sinódico, gerada pelo agente](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1401 demo --lang pt
ARA 1401 · Planejador de Fases da Lua — demo (data fixa)
Data: 2026-12-18 · Fase: Quarto Crescente
Idade da Lua: 9.05 dias · Iluminação: 67.4% · Ciclo: 30.7%
Próxima lua cheia: 2026-12-24 (em 5.71 dias)
Próxima lua nova: 2027-01-07 (em 20.48 dias)
Melhor observação: da tarde até a noite, se põe perto da meia-noite (15:00–00:00)

Calendário 2026-12 (day: illumination% phase):
  01: 56%  02: 45%  03: 35%  04: 25%  05: 17%  06: 10%  07:  4%
  08:  1%  09:  0%  10:  1%  11:  5%  12: 10%  13: 18%  14: 26%
  15: 36%  16: 47%  17: 57%  18: 67%  19: 77%  20: 85%  21: 92%
  22: 97%  23: 99%  24:100%  25: 98%  26: 94%  27: 88%  28: 81%
  29: 72%  30: 62%  31: 51%

Aproximação por movimento médio; horários locais variam com lugar e estação.
```

Planeje sua própria data a partir de um arquivo JSON (veja
`exemplo/consulta.json`):

```console
$ ./bin/ara1401 plan exemplo/consulta.json
$ ./bin/ara1401 plan exemplo/consulta.json --json
$ ./bin/ara1401 demo --lang es        # relatório em espanhol (en|pt|es)
```

A entrada é `{"date":"YYYY-MM-DD"}` com `"year"`/`"month"` opcionais
para escolher o mês do calendário (padrão: o mês da própria data).

## Como rodar

Requer Node 22+ (type stripping nativo de TypeScript; zero
dependências, nada para instalar).

```console
$ ./bin/ara1401 --version
$ ./bin/ara1401 demo
$ ./bin/ara1401 serve        # página do disco em http://127.0.0.1:14010/
$ make check                 # testes + diff do gráfico determinístico + demo + exemplo
```

## API (só local, 127.0.0.1:14010)

| Rota | O que retorna |
|---|---|
| `GET /` | Página do disco lunar trilíngue (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1401","porta":14010}` |
| `GET /api/demo` | O plano da demo de data fixa em JSON |
| `POST /api/plan` | Plano para `{"date":"YYYY-MM-DD"}` (year/month opcionais) |

## Testes

```console
$ node --test tests/*.test.ts
```

Matemática do núcleo (lua nova de referência, iluminação de cheia e
quartos, calendário, próximas luas, entrada inválida), a API HTTP e
os três idiomas: paridade de chaves dos dicionários EN/PT/ES, seletor
+ preferência salva e os três READMEs linkados entre si.

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1`, não
há conta, telemetria nem chamada de rede externa, e as datas que você
planeja nunca saem da sua máquina. O único valor guardado é sua
preferência de idioma no `localStorage` do navegador.

## Limites honestos

Isto é uma **aproximação astronômica por movimento médio**, não uma
efeméride: ela supõe que a Lua se move na velocidade média ao longo
de um mês sinódico de 29,530588853 dias, então o instante de uma fase
pode diferir de um almanaque oficial por algumas horas, e a
iluminação é o valor geométrico médio. O nascer, o pôr e a altura da
Lua dependem da sua latitude, do horizonte e da estação — as janelas
de observação são orientação de horário local aproximado, não tabela
para o seu lugar. Para eclipses, ocultações ou planos de observação
precisos, consulte uma efeméride oficial.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).

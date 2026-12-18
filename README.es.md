# ARA 1401 · Planificador de Fases Lunares

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demostración del ARA 1401 Planificador de Fases Lunares](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo del ARA 1401" width="96" align="left">

**Un disco lunar graduado para cualquier fecha — fase, iluminación,
edad de la Luna, próximas lunas llena y nueva, calendario del mes y
la mejor ventana de observación, calculados localmente.**

El ARA 1401 es un calendario de fases lunares con iluminación y
mejores ventanas de observación. Dale una fecha y calcula la fase
media desde el mes sinódico (29,530588853 días) y una luna nueva
conocida (2000-01-06 18:14 UTC): edad de la Luna en días, porcentaje
iluminado, una de las ocho fases, cuándo caen las próximas lunas
llena y nueva, un calendario día a día del mes y la ventana de
observación que encaja con la fase (cielo oscuro en luna nueva,
creciente al anochecer, luna llena toda la noche, menguante antes del
amanecer…). Todo funciona en tu máquina: sin cuenta, sin telemetría,
sin red externa, cero dependencias (solo la biblioteca estándar de
Node 22+).

<br clear="left">

![Página del disco lunar graduado](assets/print.png)

## Qué hace

- **Fase para cualquier fecha** — edad de la Luna (0–29,53 días),
  iluminación % desde el ángulo de fase, creciente/menguante y una de
  las ocho fases: Nueva, Creciente, Cuarto Creciente, Gibosa
  Creciente, Llena, Gibosa Menguante, Cuarto Menguante, Menguante.
- **Próximas lunas llena y nueva** — instantes ISO (UTC) y a cuántos
  días están.
- **Calendario del mes** — cada día del mes con su fase e
  iluminación, calculado a las 12:00 UTC para que el día del
  calendario sea estable.
- **Mejor ventana de observación** — recomendación en lenguaje simple
  por fase, con hora local aproximada (al anochecer, toda la noche,
  después de medianoche, amanecer, cielo oscuro…).
- **Página del disco lunar trilingüe** — interfaz completa en inglés
  (predeterminado), portugués y español, con selector EN/PT/ES
  visible y preferencia guardada en `localStorage`. El héroe es un
  disco lunar grande con la sombra de la fase y un anillo graduado
  con aguja en la posición del ciclo; elige otra fecha y todo se
  recalcula.

![Iluminación a lo largo de un mes sinódico, generada por el agente](assets/grafico.svg)

## Ejemplo real (demo determinística)

```console
$ ./bin/ara1401 demo --lang es
ARA 1401 · Planificador de Fases Lunares — demo (fecha fija)
Fecha: 2026-12-18 · Fase: Cuarto Creciente
Edad de la Luna: 9.05 días · Iluminación: 67.4% · Ciclo: 30.7%
Próxima luna llena: 2026-12-24 (en 5.71 días)
Próxima luna nueva: 2027-01-07 (en 20.48 días)
Mejor observación: de la tarde a la noche, se pone cerca de medianoche (15:00–00:00)

Calendario 2026-12 (day: illumination% phase):
  01: 56%  02: 45%  03: 35%  04: 25%  05: 17%  06: 10%  07:  4%
  08:  1%  09:  0%  10:  1%  11:  5%  12: 10%  13: 18%  14: 26%
  15: 36%  16: 47%  17: 57%  18: 67%  19: 77%  20: 85%  21: 92%
  22: 97%  23: 99%  24:100%  25: 98%  26: 94%  27: 88%  28: 81%
  29: 72%  30: 62%  31: 51%

Aproximación por movimiento medio; los horarios locales varían con el lugar y la estación.
```

Planifica tu propia fecha desde un archivo JSON (ver
`exemplo/consulta.json`):

```console
$ ./bin/ara1401 plan exemplo/consulta.json
$ ./bin/ara1401 plan exemplo/consulta.json --json
$ ./bin/ara1401 demo --lang pt        # informe en portugués (en|pt|es)
```

La entrada es `{"date":"YYYY-MM-DD"}` con `"year"`/`"month"`
opcionales para elegir el mes del calendario (predeterminado: el mes
de la propia fecha).

## Cómo ejecutar

Requiere Node 22+ (type stripping nativo de TypeScript; cero
dependencias, nada que instalar).

```console
$ ./bin/ara1401 --version
$ ./bin/ara1401 demo
$ ./bin/ara1401 serve        # página del disco en http://127.0.0.1:14010/
$ make check                 # pruebas + diff del gráfico determinístico + demo + ejemplo
```

## API (solo local, 127.0.0.1:14010)

| Ruta | Qué devuelve |
|---|---|
| `GET /` | Página del disco lunar trilingüe (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1401","porta":14010}` |
| `GET /api/demo` | El plan de la demo de fecha fija en JSON |
| `POST /api/plan` | Plan para `{"date":"YYYY-MM-DD"}` (year/month opcionales) |

## Pruebas

```console
$ node --test tests/*.test.ts
```

Matemática del núcleo (luna nueva de referencia, iluminación de llena
y cuartos, calendario, próximas lunas, entrada inválida), la API HTTP
y los tres idiomas: paridad de claves de los diccionarios EN/PT/ES,
selector + preferencia guardada y los tres READMEs enlazados entre
sí.

## Privacidad

Local y privado por diseño: el servidor escucha solo en `127.0.0.1`,
no hay cuenta, telemetría ni llamada de red externa, y las fechas que
planificas nunca salen de tu máquina. El único valor guardado es tu
preferencia de idioma en el `localStorage` del navegador.

## Límites honestos

Esto es una **aproximación astronómica por movimiento medio**, no una
efeméride: supone que la Luna se mueve a su velocidad media a lo
largo de un mes sinódico de 29,530588853 días, así que el instante de
una fase puede diferir de un almanaque oficial por algunas horas, y
la iluminación es el valor geométrico medio. La salida, la puesta y
la altura de la Luna dependen de tu latitud, del horizonte y de la
estación — las ventanas de observación son orientación de hora local
aproximada, no un horario para tu lugar. Para eclipses, ocultaciones
o planes de observación precisos, consulta una efeméride oficial.

## Licencia

MIT © 2026 allyxzs — ver [LICENSE](LICENSE).

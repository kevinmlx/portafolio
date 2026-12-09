---
title: "Estudio de siman.li"
source: "https://www.siman.li/"
author: "Siman Li"
date: "2026-12-08"
tags:
  - hallmark
  - inspiracion
  - diseno
  - portfolio
status: "referencia"
method: "Inspección con Chromium a 1440x900 y 390x844; modo noche real de Nueva York; vistas Index e Images."
---

# Estudio de siman.li

> Referencia de diseño, no una página construida con Hallmark.
> La leí con la lente de Hallmark: Floor, Reflex, Finish, shape, theme y signature.
> No se copió ningún asset ni se modificó el sitio.

## La lectura en cuatro líneas

- **Qué es:** el portafolio de Siman Li, creative technologist. El trabajo del visitante es ver el trabajo y contactarlo.
- **Qué funciona y se queda:** el paisaje vivo, el índice tipográfico, la dualidad papel/tinta, el motivo del scroll y la disciplina tipográfica. Prácticamente todo.
- **Qué lee como generado:** casi nada. Las pocas “señales” que Hallmark marcaría —labels en mayúsculas trackeadas, una palabra en itálica dentro de un titular romano, mono en labels— aquí son un sistema deliberado, no un accidente.
- **Qué está roto:** detalles de accesibilidad, no de diseño: no hay jerarquía de `h2`, el microtexto gris está al límite de contraste, el cursor personalizado y la preview solo-hover son riesgos, y el paisaje depende de JS.

---

## La idea central

No es “un portafolio con una ilustración bonita”. Es **un paisaje que funciona como sistema operativo de toda la página**:

- El hero es *The other shore*: un paisaje chino dibujado a línea que sigue la hora, estación y clima reales de Nueva York.
- El nombre del autor significa “pensar largo y lejos” (思 / 曼); el río, la barca y la otra orilla son literalmente el paso de la vida.
- Los proyectos se desenrollan como scrolls colgantes.
- La foto personal también está montada entre rodillos, como un scroll.
- Los premios son sellos dibujados en SVG, no badges de terceros.
- El footer es la orilla: agua, juncos, una barca.
- El cursor es una flecha dibujada a mano; sobre un link se vuelve un círculo punteado.

Es la misma metáfora aplicada al hero, la navegación, los previews, los premios, la foto, el footer y el cursor. Eso es lo que Hallmark llama **material**: no un moodboard, sino una sustancia que se puede extender a todo.

---

## El sistema, decodificado

| Capa | Decisión |
|---|---|
| **Color** | Papel `#F2EFE6` / tinta `#1A1916` + cuatro grises (`#6E6A62`, `#8C877D`, `#B3AEA2`, `#CFC9BB`). Dark: `#161511` / `#EFEADF`. **Sin color de acento**: el color lo ponen las fotos y el cielo. |
| **Tipografía** | EB Garamond 400 (romana e itálica), Cutive Mono (cuerpo y labels), Noto Serif SC 500 subseteada a solo tres glifos: 思, 曼, 李. Una sola weight. |
| **Escala** | H1 ≈100 px; títulos del índice ≈56 px; cuerpo 14–16 px mono; labels 12–13 px. Todo con `clamp()` y `svh`. |
| **Layout** | Full-bleed asimétrico. Hero `position: sticky; height: 100svh`. Las “sheets” suben por encima con sombra. Listas con hairlines, about a dos columnas, facts como `<dl>`, footer como orilla. |
| **Chrome** | Nombre + Work / Art / About. Un solo CTA real: el email. Sin cards, sin logo wall, sin cookie banner, sin botones flotantes. |
| **Movimiento** | Typewriter de roles en el H1; escena viva (sol/luna, estrellas, estación, lluvia/nieve, viento); orbe que invierte día/noche; barca que avanza según la fracción de vida vivida; hover que desenrolla un scroll; view transitions al abrir un proyecto. |
| **Datos** | Open-Meteo para el clima de NYC; días desde el nacimiento; altitud solar para decidir el tema antes del primer paint. Parámetros `?season=`, `?wx=`, `?wind=`, `?temp=`, `?age=` para estados deterministas. |

### Los dos modos

- **Index:** una lista tipográfica enorme, con hairlines y categorías en mono. Al hacer hover/focus sobre un proyecto, se desenrolla una preview con rodillos. Es el modo “leer”.
- **Images:** una grid escalonada de cards con captions, más una columna de CV/premios. En desktop las cards se pueden arrastrar y aparece “tidy up” para ordenarlas. Es el modo “mirar”.

El mismo contenido, dos intenciones. El modo texto no es un fallback: es la vista principal.

### La inversión papel/tinta

No es un dark mode toggle. Las “rooms” intercambian material:

- De noche: hero oscuro, `paper` claro, `ink-room` oscuro, about claro.
- De día: se invierte.

El tema lo decide la altitud del sol en Nueva York, calculada en un script inline antes del primer paint para evitar el flash. El orbe del paisaje permite invertirlo temporalmente; al recargar, la página vuelve a seguir el cielo real. Es un detalle poético y técnico a la vez.

---

## Las siete lecciones

1. **Una metáfora, no un moodboard.** El paisaje no decora: organiza. La barca, la orilla, los scrolls, los sellos y el cursor son la misma idea.
2. **El contenido real es el adorno.** Clientes reales, premios reales, foto real, días vividos, clima real. No hay métricas inventadas ni logo walls.
3. **Restricción tipográfica brutal.** Dos familias y media, una weight, cero color de acento. La jerarquía sale de tamaño, itálica y caja. Por eso se ve editorial y no template.
4. **Dos modos de mirar.** Index e Images respetan dos intenciones distintas sin duplicar contenido.
5. **La inversión como sistema.** Las rooms no cambian de color: cambian de material. Eso hace que la página se sienta viva.
6. **Detalles con función.** El scroll preview, los rodillos, el sello, el “tidy up”: cada detalle es una metáfora o una affordance, no un gimmick.
7. **Accesibilidad dentro del arte.** `sr-only` con el H1 completo, `aria-pressed` en los toggles, `:focus-visible`, `prefers-reduced-motion`, videos lazy. El arte no excusa lo básico.

---

## Lo que Hallmark le marcaría (y por qué aquí funciona)

| Señal | Regla de Hallmark | Por qué aquí funciona | Si lo copias |
|---|---|---|---|
| Labels en mayúsculas trackeadas | Floor 9 / 67 | Es la voz “índice/archivo”; consistente y limitada al chrome | Usa **un** estilo de label, no tres; no tracker el cuerpo |
| Una palabra en itálica dentro de un titular romano | Floor 3 / 38i | Es el único mecanismo de énfasis; el sitio entero es un diálogo serif/mono | Sin ese sistema, se lee como truco |
| Mono en labels | Reflex 64 | Aquí el mono es la voz del cuerpo, no un acento decorativo; el contenido es un índice | Solo si tu contenido es de archivo/índice |
| Microtexto gris claro | Contraste | `--mu` sobre paper da 4.68:1 (pasa AA por poco); los grises más claros son decorativos | No uses `--mid` para texto de 12 px; sube un paso |
| Sin `h2` | Jerarquía | Las secciones usan `<p class="caps">`; el about usa `<p>` | Añade `h2` reales o visualmente ocultos |
| Cursor personalizado | Usabilidad | Lleva la metáfora de la tinta | Mantén el cursor nativo como fallback; prueba forced-colors y touch |
| Preview solo hover | Accesibilidad | El título sigue visible y `:focus-visible` funciona; en touch existe Images | Añade una alternativa táctil clara |
| Paisaje solo JS | Progressive enhancement | El contenido sigue; la escena es decorativa | Añade un frame estático de fallback |
| 620 palabras / H1 largo | 58 / 44b | El H1 visible es una línea corta que rota; las palabras son el portafolio | No copies los números del lint sin contexto |

El veredicto corto: **no es slop**. Es una página con una idea y muchos detalles. El peligro de copiarla es copiar la superficie —Garamond itálica, mono, paisaje a línea— sin el sistema que la sostiene. Eso sí sería el mismo slop con otro disfraz.

---

## Si lo llevas a `kev.dev`

No copiaría nada literal. Copiaría el método:

1. **Encuentra tu material** en tu propia historia, nombre, lugar o forma de trabajar; no en el paisaje chino ni en esta paleta.
2. **Dos tipos y un acento** (o ninguno). Elimina el resto.
3. **Una firma con datos reales**, no una ilustración genérica. Hazla determinista con parámetros de URL para poder testearla y capturarla.
4. **Un índice de dos modos** si tienes muchos proyectos: texto para leer, imágenes para mirar. Haz que el modo texto sea excelente, no un fallback.
5. **Dos o tres pares de superficies que inviertan** (papel/tinta), decididos por el contexto, no por un toggle.
6. **Chrome invisible:** nombre + tres links + una acción de contacto.
7. **Lleva la metáfora a los detalles** (reglas, sellos, marcos, cursor), no a gradientes decorativos.
8. **Antes de publicar:** outline de `h2`, contraste del microtexto, focus, reduced motion, fallback estático y móvil.

**Veredicto:** 9/10 como referencia. Lo más fuerte no es el dibujo: es la coherencia entre la persona, el material y la interacción. Es exactamente lo contrario de una página generada: una idea, muchos detalles, cero relleno.

---

## Cómo usar este documento

### En una sesión de OpenCode

Adjúntalo con `@` desde el composer:

```text
@docs/hallmark/estudio-siman-li.md
```

O pídelo en texto:

```text
Lee docs/hallmark/estudio-siman-li.md y úsalo como referencia
para rediseñar la home de kev.dev. No copies la superficie:
aplica el método (material propio, dos modos, una firma, chrome invisible).
```

### Con Hallmark

- Úsalo en el **Step 2 (Shape)** como inventario de lo que quieres aprender: dos modos, una firma, una metáfora.
- Úsalo en el **Step 3 (Direction)** como criterio para elegir tema, no como tema. El tema de Hallmark se reparte con `theme.mjs deal`; este documento no es un tema.
- No lo uses como excusa para saltarte el **Floor**. Las “violaciones” de siman.li funcionan porque hay un sistema detrás; si tu build no lo tiene, Hallmark las va a marcar con razón.

### Qué no hacer

- No copies el paisaje chino, la paleta exacta, el cursor ni el typewriter.
- No conviertas el estudio en un `design.md`; es una referencia, no un sistema bloqueado.
- No lo uses como brief de copy: las palabras de Siman son suyas.

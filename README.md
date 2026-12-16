# kev.dev

Portafolio personal de Kevin Martinez: un archivo de proyectos, experimentos y las cosas que lo mantienen curioso.

## Desarrollo

Requiere Node 22.23.4 o superior.

```sh
npm ci
npm run dev
```

El sitio queda en `http://localhost:4321/`.

## Build

```sh
npm run build
npm run preview
```

## Estilos

Tailwind v4 está configurado para componentes nuevos. Los tokens de `@theme` apuntan a las variables de `portfolio.css`, así que las utilidades respetan las fases del sitio:

```html
<section class="bg-paper text-ink font-serif p-gutter gap-col">
```

Disponibles: `paper`, `paper-2`, `ink`, `muted`, `rule`, `focus`, `sheet`, `sheet-2`, `sheet-ink`, `sheet-muted`, `sheet-muted-strong`, `sheet-rule`; `font-serif`, `font-mono`, `font-display`, `font-body`, `font-outlier`; `p-gutter`, `p-step`, `gap-col`.

El hero, el cielo, el sol y el almanaque de `yo` siguen en CSS propio porque son SVG animado, estados por fase, pseudo-elementos y `prefers-reduced-motion`.

## GitHub Pages

El deploy corre con `.github/workflows/deploy.yml` usando la acción oficial de Astro.

1. Creá el repositorio en GitHub y pusheá la rama `main` o `master`.
2. En **Settings → Pages → Build and deployment**, elegí **GitHub Actions** como source.
3. El workflow construye y publica el sitio en cada push, o manualmente desde la pestaña **Actions**.

`astro.config.mjs` toma `site` y `base` de `GITHUB_REPOSITORY` durante el build:

- repositorio `<usuario>/<repo>` → `https://<usuario>.github.io/<repo>/`
- repositorio `<usuario>/<usuario>.github.io` → `https://<usuario>.github.io/`

En local usa `site: http://localhost:4321` y `base: /`. El favicon respeta `BASE_URL`, así que funciona igual en la raíz y en un project site.

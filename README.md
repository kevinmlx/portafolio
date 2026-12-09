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

## GitHub Pages

El deploy corre con `.github/workflows/deploy.yml` usando la acción oficial de Astro.

1. Creá el repositorio en GitHub y pusheá la rama `main` o `master`.
2. En **Settings → Pages → Build and deployment**, elegí **GitHub Actions** como source.
3. El workflow construye y publica el sitio en cada push, o manualmente desde la pestaña **Actions**.

`astro.config.mjs` toma `site` y `base` de `GITHUB_REPOSITORY` durante el build:

- repositorio `<usuario>/<repo>` → `https://<usuario>.github.io/<repo>/`
- repositorio `<usuario>/<usuario>.github.io` → `https://<usuario>.github.io/`

En local usa `site: http://localhost:4321` y `base: /`. El favicon respeta `BASE_URL`, así que funciona igual en la raíz y en un project site.

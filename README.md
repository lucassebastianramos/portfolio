# Portfolio de Lucas Sebastián Ramos

Sitio y CV en español e inglés: [lucassramos.codekatzen.dev](https://lucassramos.codekatzen.dev). Next.js 16, React 19, TypeScript, Tailwind CSS 4 y Motion.

## Desarrollo

```bash
npm install
npm run dev
```

## Dónde está cada cosa

- `src/data/portfolio.ts`: textos, proyectos, experiencia y certificaciones del sitio.
- `src/data/resume.ts`: contenido del CV (`/cv`).
- `src/components/liquid-glass`: superficie de vidrio.
- `DESIGN.md`: reglas de diseño y de textos.

## Enlaces en inglés

`?lang=en` abre el sitio o el CV en inglés: `lucassramos.codekatzen.dev/?lang=en`, `lucassramos.codekatzen.dev/cv?lang=en`.

## Regenerar los PDF y la imagen para redes

Después de editar el CV o las capturas, con el sitio compilado y corriendo, y Playwright instalado:

```bash
node scripts/render-assets.mjs http://localhost:3000
```

El CV público no lleva teléfono. Para generar uno con teléfono en `private/`, que git ignora:

```bash
CV_PHONE="+54 11 0000-0000" node scripts/render-assets.mjs http://localhost:3000
```

El script falla si el CV no entra en una hoja A4.

## Publicación

Vercel publica `main` en producción y genera una vista previa por cada pull request.

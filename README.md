# Portfolio — Lucas Sebastián Ramos

Nuevo portfolio profesional y CV ATS de 1 página construido desde cero con **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Motion** y un motor óptico propio de **Apple Liquid Glass** (refracción por Ley de Snell sobre SVG `<feDisplacementMap>` + dispersión cromática + brillo especular Fresnel reactivo al puntero).

## Arquitectura & Principios

- **Contrato Anti-AI-Slop ([DESIGN.md](./DESIGN.md)):** Cero gradientes violetas/índigo, cero títulos degradados, cero grillas genéricas de 3 columnas con icon-tiles y cero métricas inventadas.
- **Apple Liquid Glass (HIG-Compliant):** Aplicado exclusivamente a la capa funcional/navegación (dock flotante, filtros segmentados, Spotlight `⌘K`, drawer de casos de estudio, lente óptico interactivo del Hero y toasts), manteniendo el contenido sobre un lienzo editorial nítido de alto contraste.
- **Dual Mode:** *Optical Porcelain* (claro por defecto) y *Obsidian Titanium* (oscuro), con persistencia local y script anti-flash.
- **Bilingüe ES / EN:** Cambio instantáneo en portfolio y CV (`/cv`).
- **CV ATS de 1 Página (`/cv`):** Optimizado para exactamente 1 hoja A4 en español e inglés, con impresión directa (`window.print()`) y PDFs estáticos en `public/`.

## Desarrollo local

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000) (y `/cv` para el currículum de 1 página).

## Build & Deploy en Vercel

```bash
npm run build
npm run start
```

Conectá este repositorio directamente en Vercel — Next.js App Router detecta toda la configuración automáticamente.

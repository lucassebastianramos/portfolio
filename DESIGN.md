# Diseño del portfolio

Reglas para cualquier cambio visual o de texto.

## Liquid Glass

- El vidrio va sólo en lo que flota sobre el contenido: navegación, barra inferior en mobile, buscador, avisos y la lente del inicio. Proyectos, piano, botones, textos y CV usan superficies opacas.
- Se usa siempre `<LiquidGlassSurface>`. En Chromium refracta con un mapa de desplazamiento SVG (`src/lib/liquid-glass-physics.ts`). En Safari y Firefox usa blur y saturación, salvo la lente, que queda transparente para no tapar la captura.
- No poner `mix-blend-mode`, `filter`, `opacity` menor a 1 ni `mask` en una superficie de vidrio, en sus capas o en sus contenedores: el navegador crea un *backdrop root* nuevo y `backdrop-filter` deja de funcionar sin avisar.
- El texto sobre vidrio usa `ink`, no los grises secundarios, porque el fondo cambia.
- `prefers-reduced-transparency` y `prefers-contrast` lo vuelven opaco.

## Color y tipografía

- Los tokens están en `src/app/globals.css`, con modo claro (por defecto) y oscuro. Hay un solo acento azul, para acciones y enlaces. Sobre el acento va `accent-ink`.
- `word-spacing: 0.06em` en todo el sitio: el espacio de la tipografía es angosto y sin eso las palabras se pegan.
- Los tres niveles de tinta cumplen 4,5:1 sobre el fondo y las superficies.
- Una sola familia: Plus Jakarta Sans. Texto de lectura de 16 px, nada por debajo de 12 px salvo las letras del piano y la tecla ESC del buscador.

## Qué evitar

- Etiquetas en mayúsculas o monoespaciadas arriba de cada título, secciones numeradas y palabras sueltas en itálica serif.
- Datos decorativos que no informan: relojes, coordenadas, fórmulas, barras.
- Degradados en títulos, manchas de color, grillas de tarjetas con íconos y tarjetas dentro de tarjetas.
- Métricas que no se puedan respaldar.

## Textos

- Contar qué problema había y qué se hizo, con verbos concretos y en primera persona.
- Todo existe en español rioplatense y en inglés. Los datos del sitio y del CV tienen que coincidir.

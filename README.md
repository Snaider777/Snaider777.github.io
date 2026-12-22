# Portafolio de Snaider Granadino

Sitio personal de Snaider Granadino, Forward Deployed AI Engineer y desarrollador full stack.
Se publica en https://snaider777.github.io con GitHub Pages.

Está hecho con React, TypeScript, Vite y Tailwind CSS. Cada ruta se prerenderiza a HTML estático
para que cargue rápido y se pueda indexar. Tiene inglés y español, modo claro y oscuro, y casos de estudio
para cada proyecto.

## Comandos

```bash
npm install
npm run dev              # desarrollo en http://localhost:5173 (muestra también los borradores)
npm run build            # build de producción en dist, sin borradores
npm run build:drafts     # build igual al de producción pero con los borradores visibles
npm run preview          # sirve dist en http://localhost:4173
npm run import-entries   # importa ../portafolio-entradas
npm run cv               # genera los PDF del CV para web en public/cv
npm run assets           # foto, íconos e imagen Open Graph
npm run contours         # curvas de nivel de la portada en src/data/contours.json
npm run screenshots      # capturas en reports/screenshots (con preview corriendo)
npm run lighthouse       # informes en reports/lighthouse (con preview corriendo)
```

## Datos

- `site.config.json` guarda los enlaces y la URL del sitio. El sitio y el CV leen de ahí. No hay correo ni teléfono públicos.
- `src/data/profile.ts` tiene la experiencia, la formación y las habilidades.
- `src/data/projects.ts` tiene los proyectos propios y une los importados.
- `src/data/imported.json` y `public/projects` los genera `npm run import-entries`. Si un slug importado
  coincide con uno propio, gana el importado. Las entradas con `status` igual a `draft-needs-approval`
  no salen en el build de producción.

Cada entrada importada vive en `portafolio-entradas/<slug>/portfolio-entry.json` con sus imágenes.
La primera imagen es la portada (1600 x 900). Si trae `caseStudy` en markdown, ese texto es el cuerpo
del caso de estudio. Sin markdown, el campo opcional `case` llena la plantilla con problema, diagrama de
arquitectura, funciones y resultado.

## Diseño, movimiento y accesibilidad

La portada dibuja las curvas de nivel del volcán de Izalco alrededor de la foto. El azul añil es el color principal
y el tono brasa solo marca dónde está el visitante. La tipografía es Archivo, con su eje de ancho para los títulos.

- Los colores son tokens en `src/index.css`, con contraste AA comprobado en claro y oscuro.
- Todas las animaciones están en CSS dentro de `prefers-reduced-motion: no-preference`. Quien pide menos movimiento ve el sitio completo y quieto.
- `src/motion.ts` marca lo que entra en pantalla, la sección activa y las transiciones entre páginas. Sin JavaScript todo el contenido queda visible.
- Al cambiar de página el foco pasa al título, y al cerrar el menú vuelve al botón que lo abrió.

## CV

`scripts/cv/generar_cv.py` es una copia del generador original adaptada para la web. No incluye teléfono,
correo ni referencias y toma los enlaces de `site.config.json`. Necesita Python con Playwright.

## Despliegue

`.github/workflows/deploy.yml` compila y publica en GitHub Pages en cada push a `main`.
En el repositorio, la fuente de Pages debe estar en GitHub Actions.

## Licencia

All rights reserved. The code is public so it can be read and reviewed, but it may not be copied, modified or redistributed without the author's permission.

Todos los derechos reservados. El código es público para que se pueda leer y revisar, pero no se puede copiar, modificar ni redistribuir sin permiso del autor.

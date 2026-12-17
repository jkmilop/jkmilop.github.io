# Juan Camilo Peña

[Español](https://jkmilop.github.io/) · [English](https://jkmilop.github.io/en/)

Portafolio bilingüe de desarrollo de software y soporte técnico. HTML estático generado con Astro, sin servidor de aplicaciones, formularios ni analítica.

## Desarrollo

Con Node.js 24 y npm, ejecutar `npm ci` y `npm run dev`. Para actualizar cargos, resultados o traducciones, editar los pares de textos de `src/data.ts`. Mantener las rutas equivalentes y revisar idiomas, enlaces y fechas. Los casos se relacionan con la posición del empleo en la lista. Revisar los índices de empleos en páginas y CV antes de insertar o reordenar entradas.

## Documentos e ilustración

Instalar Chromium con `npx playwright install chromium`. Regenerar los cuatro PDF mediante `node scripts/cv.mjs`. Revisar cada hoja y sus metadatos. Excluir archivos de candidatura, datos privados, referencias personales y material interno. Los canales públicos son LinkedIn y GitHub.

La ilustración de los Andes y la imagen social se generan con `node scripts/art.mjs`. Las fuentes se sirven localmente. Las licencias de Source Sans 3, Source Serif 4 e IBM Plex Mono se incluyen en public.

## Pruebas y publicación

Instalar Poppler y ejecutar `npx playwright install --with-deps chromium firefox webkit`. Ejecutar `npm run check && npm run build`. Servir la compilación con `python3 -m http.server 4321 -b 127.0.0.1 -d dist`. En otra terminal ejecutar `npm test`. El informe visual local se guarda en reports. Las pruebas recorren 14 rutas, ocho anchos, enlaces, descargas, navegación por teclado, privacidad y reglas axe en Chromium. La página 404 se entrega aparte.

Para medir la portada, ejecutar `npx lighthouse http://127.0.0.1:4321/ --output-path=reports/lighthouse.html` con Chrome instalado.

Un push a main activa Pages tras las validaciones. Comprobar el resultado en Actions y probar las rutas tras publicar. Para recuperar una versión, aplicar `git revert` al cambio defectuoso y enviar el nuevo commit a main. Para migrar de dominio, verificar la propiedad en GitHub, configurar DNS y Pages, actualizar site, base, robots y este documento y revisar HTTPS y enlaces canónicos.

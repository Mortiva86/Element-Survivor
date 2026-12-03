# Elements Survivor
Roguelike de supervivencia 2D en HTML/JS/Canvas. Titular: Mortiva86 · Creadores: Mortiva86, heectoramm · Instagram @Mortiva86

## Cómo se usa (sin saber programar)
1. Instala Node.js (nodejs.org).
2. Abre una terminal en esta carpeta y escribe `node build.js`.
3. Se crea `dist/elements-survivor.html`: ese es el juego. Ábrelo con doble clic o súbelo a una web.

## Subir a GitHub con URL gratuita (GitHub Pages)
1. Crea cuenta en github.com y pulsa **New repository** (nombre: elements-survivor, público).
2. **Add file → Upload files**: arrastra TODO el contenido de esta carpeta (incluida `docs`) y pulsa Commit.
3. **Settings → Pages → Branch: main, carpeta /docs → Save**.
4. En 1–2 minutos tu juego estará en `https://TU-USUARIO.github.io/elements-survivor/`.
5. Cada vez que cambies el juego: `node build.js` y vuelve a subir `docs/index.html`.

## Dónde está cada cosa
- `src/js/` – el código del juego, ordenado en 24 archivos por tema (utilidades, datos, sonido, sprites, ataques, enemigos, fusión, menús…). Los últimos (`19`–`23`) son las capas de mejoras recientes (fusiones, ataques, mapas, enemigos).
- `src/index.template.html` – la página (estilos y pantallas).
- `build.js` – une todo en un solo HTML. El resultado es idéntico al juego actual.
- `data/` – elementos, ataques, recetas, mapas, personajes y reliquias en JSON (referencia/ports futuros).
- `tests/` – pruebas automáticas (necesitan `npm install` para Playwright): `npm test`.
- `legal/` – autores, licencias y plantilla de acuerdo (pendiente de rellenar).

## Plan
1. ✅ Código separado en archivos y proceso de compilación.
2. URL pública (GitHub Pages / itch.io).
3. Fundir las capas parcheadas en el código base (limpieza anti-bugs) + TypeScript.
4. Guardado y clasificación en la nube.
5. Multijugador local.
6. Steam (Tauri/Electron + Steamworks).
7. Android/iOS (Capacitor).

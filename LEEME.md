# Páginas para Katherine — guía rápida

## Cómo está organizado
- `index.html` + `pagina-actual.js` → el "interruptor". El link del sticker NFC apunta aquí y NUNCA cambia.
- `primera-pagina/` → tu primera página completa (con su propio `contenido.js`, fotos, música y fondos).
- Cada página nueva va en su propia carpeta (`segunda-pagina/`, `navidad/`, …). Las viejas siguen existiendo.

## Subirla (una sola vez)
1. Crea una cuenta en github.com y un repositorio público nuevo (ej. `para-katherine`).
2. "Add file → Upload files": arrastra TODO el contenido de esta carpeta (con subcarpetas) y haz Commit.
3. Settings → Pages → Source: "Deploy from a branch", rama `main`, carpeta `/ (root)` → Save.
4. En 1-2 minutos te da el link, ej. `tuusuario.github.io/para-katherine/`.
5. Escribe ESE link en el sticker NFC con la app "NFC Tools" (Write → Add a record → URL). No lo bloquees.

## Editar la página actual
Entra a `primera-pagina/contenido.js` en GitHub → lápiz → cambia textos, fotos, frases, canción → Commit. Listo.

## Poner una página NUEVA en el mismo sticker
1. Cuando tengas la página nueva, sube su carpeta (ej. `segunda-pagina/`) al repositorio.
2. Abre `pagina-actual.js` → lápiz → cambia `"primera-pagina"` por `"segunda-pagina"` → Commit.
3. En 1-2 minutos, al acercar el celular al sticker, abre la nueva. El sticker no se toca.
4. La página anterior sigue viva en `tuusuario.github.io/para-katherine/primera-pagina/` por si quieres volver o guardarla.

## Si algo se rompe
Casi siempre es una comilla o coma de más/menos en `contenido.js`. En GitHub, pestaña "History" → vuelve a la versión anterior.

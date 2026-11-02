# Del terreno al hogar — portafolio inmobiliario

Página web estática (sin instalar nada). Abre `index.html` con doble clic, o mejor, con un servidor local para que los videos carguen bien:

```bash
python -m http.server 8765
```

y entra a http://127.0.0.1:8765

## Qué hay
- `index.html` — toda la página (HTML + CSS + JS, sin librerías externas).
- `media/videos` — 6 mensajes en video, comprimidos a 720×1280 (~30 MB en total).
- `media/posters` — carátula de cada video.
- `media/img` — plano del Sublote 1 de Cañete, recortado **sin** el cuadro de datos ni el nombre de la propietaria.

## Qué es dato y qué es supuesto
- **Dato del plano:** 0.87 ha, perímetro 531.19 m, lados de 213.00 / 46 / 230.69 / 41.50 m.
- **Supuesto (esquema):** la vía interna de 8 m, los 20 lotes de ~270 m² y las áreas comunes. Para cambiarlos, edita la sección `geometría` del script (`COLS`, filas y `common`).
- **Por definir:** todo lo de la casa hogar.

## Cómo cambiar textos
Busca el texto en `index.html` y edítalo. Las propiedades están en la sección `#portafolio`.

## Publicarla en GitHub Pages (gratis)
1. Crea un repositorio en GitHub y sube esta carpeta.
2. Settings → Pages → Branch `main`, carpeta `/ (root)`.
3. La página queda en `https://<usuario>.github.io/<repositorio>/`.

**Ojo con la privacidad:** con una cuenta gratuita, GitHub Pages solo funciona con repositorios públicos, así que la página sería visible para cualquiera que tenga el enlace. La página lleva `noindex` para que los buscadores no la listen, pero eso no la hace privada. Antes de publicar, revisa que no haya nada que no quieras mostrar.
Alternativa gratuita con acceso restringido: Cloudflare Pages + Cloudflare Access (hasta 50 usuarios).

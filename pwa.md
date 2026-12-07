# PWA (opcional)

Una app Lightweave **puede** además ser instalable: queda en la pantalla de inicio o el escritorio y se abre en su propia ventana, como una aplicación. Eso es una PWA (Progressive Web App). La página tiene que funcionar igual en el navegador si nadie la instala.

La mayoría de las apps de Pablo no lo necesitan (aprox. 70 %). Úsalo solo si el proyecto lo pide.

## Lo que la app necesita (Lightweave no lo agrega solo)

1. **`manifest.webmanifest`** enlazado con `<link rel="manifest" href="/manifest.webmanifest">`:

```json
{
  "name": "Nombre completo de la app",
  "short_name": "Nombre corto",
  "description": "Una frase sobre para qué sirve.",
  "lang": "es",
  "start_url": "/",
  "scope": "/",
  "display": "standalone",
  "background_color": "#f6f4ef",
  "theme_color": "#f6f4ef",
  "icons": [
    { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any" },
    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any" },
    { "src": "/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```

   `background_color` y `theme_color` usan el valor de `fondo` del tema elegido (Petróleo: `#f6f4ef`; Niebla: `#f2f4f7`; Ciruela: `#f7f5f8`). Con la cabecera de color, `theme_color` es el `acento`.

2. **Íconos** de 192 y 512 px, más uno *maskable* de 512 px con el dibujo dentro del 80 % central. Agrega `<link rel="apple-touch-icon" href="/apple-touch-icon.png">` para iPhone.
3. **Service worker** (`sw.js`) registrado después de cargar la página. Guarda la interfaz para que abra sin conexión tras la primera visita. Al haber versión nueva, muéstralo con un `Aviso` y actualiza cuando la persona toque «Actualizar», nunca en medio de una acción.
4. **HTTPS.** Sin HTTPS no hay instalación (salvo `localhost` al desarrollar).

## Cómo se ofrece la instalación

- Usa el componente `Instalar`. En Chrome, Edge y Android, guarda el evento `beforeinstallprompt` y ábrelo cuando la persona toque «Instalar».
- En iPhone no existe ese evento: el botón muestra los pasos (Compartir → Agregar a pantalla de inicio → Agregar).
- No lo muestres si ya está instalada (`matchMedia('(display-mode: standalone)')` o `navigator.standalone`).
- «Ahora no» lo oculta por un tiempo (por ejemplo, 7 días, como en Mi ruta Sochiradi). Guárdalo en `localStorage` dentro de `try/catch`.
- Nunca pidas permiso de notificaciones al mismo tiempo que la instalación.

## Antes de dar la PWA por lista

- La instalación se probó en un teléfono real Android y en un iPhone, o el informe dice que solo se probó en emulación.
- Funciona sin conexión después de la primera carga.
- Una versión nueva no borra lo que la persona guardó.

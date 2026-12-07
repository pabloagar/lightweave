# Tokens

`tokens.json` es la fuente única de colores, letra, espacios, radios, sombras y medidas. `tokens.css` es lo mismo listo para usar como variables CSS (`var(--acento)`).

## Usar un tema

Carga `tokens.css` y pon el tema en `<html>`:

```html
<html data-theme="petroleo">  <!-- o "niebla", o "ciruela" -->
```

| Tema | Carácter | Acento | Fondo |
|---|---|---|---|
| Petróleo (por defecto) | Sobrio, clínico, cálido | `#0b5c6b` | `#f6f4ef` |
| Niebla | Azul grisáceo, institucional | `#34558c` | `#f2f4f7` |
| Ciruela | Morado apagado, más personal | `#5e4387` | `#f7f5f8` |

Los tres vienen de las paletas del Libro PADDS. Los colores de estado (en proceso, logrado, atrasado) y de aviso son iguales en los tres temas, para que se reconozcan en cualquier app.

## Nombres de color

| Token | Uso |
|---|---|
| `fondo` | Fondo de página tipo papel. |
| `superficie` | Tarjetas, campos, cabecera, diálogos. |
| `neutro` | Riel del segmentado, contadores, estado neutro. |
| `linea` / `divisor` | Bordes decorativos y separadores. |
| `borde-control` | Bordes de campos y botones secundarios (3:1). |
| `tinta` / `tinta-suave` | Texto principal y secundario. |
| `acento` / `acento-hover` | Botón principal, ítem activo, enlaces, foco. |
| `acento-tinte` / `sobre-tinte` | Fondo de ítem activo o destacado y su texto. |
| `sobre-acento` | Texto sobre `acento`. |
| `foco` | Anillo de foco (igual a `acento`). |
| `aviso-fondo` / `aviso-texto` | Avisos del sistema. |
| `estado-{proceso,logrado,atrasado}-{fondo,texto,punto}` | Etiquetas de estado. |

## Crear un tema nuevo

Copia un tema existente en `tokens.json`, cambia sus valores y verifica el contraste (regla O1): `tinta` y `tinta-suave` sobre `fondo`, `superficie` y `neutro`; `sobre-acento` sobre `acento`; `sobre-tinte` y `acento` sobre `acento-tinte`, con 4,5:1 como mínimo; `borde-control` sobre `superficie` y `acento` sobre `fondo`, con 3:1 como mínimo. Los tres temas actuales cumplen todas esas parejas.

## Tipografía

La familia por defecto es la del sistema (`system-ui`). Para usar otra, cambia `--font-sans` y `--font-display`, después de verificar su licencia (regla O5). Fuentes ya usadas en las apps de origen: Inter y Plus Jakarta Sans (ECICEP, ambas incluyen su licencia SIL OFL 1.1 en ese repositorio), Figtree y Fraunces (La Libreta) y Barlow (Mi ruta Sochiradi), estas últimas sin licencia verificada para Lightweave todavía.

Estilos: `titulo` 30 px · `seccion` 22 px · `subtitulo` 18 px · `cuerpo` 16 px · `cuerpo-grande` 18 px · `meta` 14 px · `etiqueta` 12 px en mayúsculas. Variante densa: `fila-titulo` 15 px · `fila-meta` 13 px · `chip` 12 px.

## Espacios, radios y medidas

- Espacios: `espacio-1` 4 · `espacio-2` 8 · `espacio-3` 12 · `espacio-4` 16 · `espacio-5` 24 · `espacio-6` 32 · `espacio-7` 48 px.
- Radios: `radio-sm` 6 · `radio-md` 10 · `radio-lg` 14 px · `radio-pill`.
- Medidas: `toque-min` 48 px · `toque-denso` 44 px · `nav-alto` 64 px · `ancho-calma` 640 px · `ancho-amplio` 1120 px.
- Sombras: `sombra-tarjeta` (casi invisible) y `sombra-dialogo` (solo diálogos).

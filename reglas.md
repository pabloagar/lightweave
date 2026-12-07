# Reglas

Lightweave tiene cuatro niveles. Para clasificar una regla nueva, pregunta:

1. Si se rompe, ¿alguien sale perjudicado (no puede leer, pierde datos, es engañado)? → **Obligatoria.**
2. ¿Es un gusto explícito de Pablo sobre cómo se ve algo? → **Preferencia estética.**
3. Si se rompe, ¿se pierde lo que hace que la app sea de Pablo? → **Principio** (ver `principios.md`).
4. Si se rompe, ¿solo cambia la apariencia o la configuración? → **Punto de partida.**

## 1. Obligatorias

No se rompen sin aprobación explícita de Pablo.

| # | Regla | Cómo se verifica |
|---|---|---|
| O1 | **Accesibilidad WCAG 2.2 AA.** Texto 4,5:1 sobre su fondo (3:1 si es de 24 px o más, o negrita de 19 px o más); bordes de controles, foco e íconos con significado 3:1. Foco de teclado siempre visible. Zona táctil de 44 × 44 px como mínimo. Sin scroll horizontal de página entre 320 y 430 px de ancho. Respeto de `prefers-reduced-motion`. | Revisar cada pareja texto/fondo en cada tema usado; navegar con teclado; probar en 320 px. |
| O2 | **Siempre en palabras.** Ningún estado, categoría o acción se comunica solo con color o solo con ícono. | Tapar los colores: ¿se entiende todo igual? |
| O3 | **Destructivo, confirmado.** Borrar, anular o vaciar pide confirmación que dice qué se pierde y si se puede deshacer. | Probar cada botón de peligro. |
| O4 | **Nada inventado presentado como real.** Sin logos inventados para marcas reales, sin datos reales de pacientes o personas en ejemplos, pruebas o capturas; solo datos sintéticos rotulados. | Revisar textos y datos de ejemplo. |
| O5 | **Licencias verificadas.** Fuentes, íconos, imágenes y librerías solo si su licencia, leída en la fuente primaria, permite el uso previsto (incluido el comercial). Registrar cuál se usó. | Cada recurso de terceros tiene su licencia anotada. |

## 2. Preferencias estéticas explícitas

Gustos de Pablo. Se respetan siempre, pero **nunca a costa de una función**.

| # | Preferencia | Qué sí hacer |
|---|---|---|
| E1 | **Sin triángulos sólidos de expansión** (▶ ▼), incluido el marcador nativo de `<details>/<summary>`. | Ocultar el marcador nativo y usar el indicador elegido en E2. |
| E2 | **Expandir y contraer se mantiene**, con un indicador integrado al diseño. | Chevron de línea que gira, signo más/menos o texto («Ver más» / «Ver menos»). Elige el que mejor calce; no hay uno obligatorio. |
| E3 | **Menú hamburguesa permitido.** | Abre un menú desplegable bajo el botón o una pantalla de menú completa. |
| E4 | **Sin paneles laterales que se deslizan** (drawers). | Para secciones: menú (E3) o navegación inferior. Para detalle: diálogo. |
| E5 | **Evita las barras de marca con íconos genéricos.** | Usa una cabecera cuando aporte navegación, contexto o una acción global. Si la pantalla se entiende con su título, empieza ahí. Ver [Plan de cuidados ECICEP](ejemplos/README.md#plan-de-cuidados-ecicep--ecicep-planpng). |
| E6 | **Justifica los párrafos largos.** | Alinea el texto corrido a ambos márgenes, también en campos editables como una transcripción. Deja la última línea de cada párrafo alineada al inicio. |
| E7 | **Quita los textos que dicen lo obvio.** | Borra las frases que repiten lo que ya comunica un título, un campo o un botón. Conserva la ayuda necesaria para actuar y entender las consecuencias. |

## 3. Principios

Cinco, con su pregunta de prueba: ver `principios.md`. Romper uno exige escribir la justificación (qué se cambia, qué principio se protege a cambio, qué se pierde) e informarla.

## 4. Puntos de partida

Lo que Lightweave hace si nadie dice otra cosa. Puedes adaptarlos cuando algo calce mejor con el proyecto. Indica en la entrega qué cambiaste y por qué.

| Tema | Punto de partida | Origen |
|---|---|---|
| Cabecera | Cuando aporte navegación, contexto o una acción global (E5), usa `superficie` con borde `linea`. El color `acento` es una alternativa para apps de marca fuerte. | ECICEP, La Libreta |
| Tipografía | Fuente del sistema (carga cero, funciona sin conexión). | Libro PADDS |
| Tema | Petróleo. También Niebla y Ciruela, o uno nuevo que cumpla O1. | Libro PADDS, ECICEP |
| Color | Un color de acento dominante; los colores de estado solo para estados. | Las 4 apps |
| Texto | Cuerpo de 16 px; 18 px si los usuarios son personas mayores o usan la app con apuro. | Libro PADDS |
| Botones | 48 px de alto en la variante Calma, 44 px en la Densa. Una acción principal rellena por pantalla. | Libro PADDS |
| Acciones | Pocas acciones visibles (en apps simples, unas tres); el resto en el detalle o en el menú. | Libro PADDS |
| Navegación | Inferior con 3 o 4 secciones en el celular; o menú hamburguesa (E3). | Libro PADDS, Sochiradi |
| Detalle | Diálogo sobre la pantalla, sin perder el lugar de lectura. | Sochiradi |
| Contenedores | Tarjeta blanca con borde fino y sombra casi nula; sin tarjetas dentro de tarjetas; sin degradados ni bordes de color a un costado. | ECICEP |
| Formularios | Una pregunta por pantalla en formularios largos; agrupar si las personas lo prefieren. | GOV.UK |
| Emojis | No se usan en la interfaz. | — |
| Vista previa con dictado | Para una vista aislada con datos ficticios, usa una grabación simulada. Si el encargo requiere grabar audio real, define el permiso, el procesamiento y la conservación del audio según el proyecto. | Prueba en frío de Lightweave |
| PWA | Solo si la app se va a instalar (la mayoría no lo necesita). | 3 de 4 apps |
| Historial | En apps con registros contables o clínicos, anular conservando historial en vez de borrar. | La Libreta |
| Densidad | Variante Calma; Densa para apps con mucha información. | Sochiradi |

## 5. Libertad del agente

En una implementación, adapta los puntos de partida e informa los cambios. Justifica por escrito cualquier desviación de un principio. Pide aprobación explícita de Pablo antes de apartarte de una regla obligatoria.

Si propones un cambio a la guía, Pablo decide si se incorpora. Los cambios aprobados se registran en `decisiones.md`.

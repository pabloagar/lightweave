# Patrones

Estos patrones recogen soluciones de las apps de Pablo y aprendizajes de pruebas como la revisión de dictado. Puedes copiar, adaptar o ignorar la implementación de ejemplo en `referencia/componentes.css`. Usa los tokens (`var(--…)`) para los colores.

## Variantes

- **Calma (por defecto).** Una columna de hasta `ancho-calma` (640 px), tarjetas como unidad, cuerpo de 16 o 18 px, botones de 48 px. Para herramientas de uso diario con pocas cosas a la vez (Libro PADDS, La Libreta, Plan de cuidados).
- **Densa.** Para apps con mucha información que se recorre y compara (agendas, catálogos, registros). Hasta `ancho-amplio` (1120 px), filas compactas en vez de tarjetas, estilos `fila-titulo`, `fila-meta` y `chip`, mínimo táctil de 44 px. Cómo lo resolvió Mi ruta Sochiradi: segmentado por día o vista, una acción por fila, detalle en diálogo, títulos largos completos (sin «…»), nada de scroll horizontal de página.

## Botón

- **Principal:** relleno `acento`, texto `sobre-acento`. Normalmente uno por pantalla.
- **Secundario:** `superficie` con borde `borde-control` y texto `acento`.
- **Texto:** subrayado, para «Ahora no», «Cancelar», «Ver más».
- **Peligro:** borde y texto `estado-atrasado-texto`; siempre con confirmación (O3).
- El texto es un verbo. Deshabilitado con una razón visible («Guardando…»). Sin íconos solos (O2).

## Control segmentado

Cambia entre 2 a 4 vistas del mismo contenido (Completa/Compacta, Por horario/Por salón, días). Riel `neutro`, opción activa en `superficie` con texto `acento`, `aria-pressed`. Más de cuatro opciones → un `select`. Cambiar de vista no borra ni guarda nada.

## Tarjeta

Una unidad de información: un acuerdo, una visita, un registro. Orden: cabeza opcional (categoría a la izquierda, estado a la derecha), lo principal en `subtitulo`, un bloque destacado en `acento-tinte` si hay una frase clave, y un pie con metadatos en `meta`. Rótulos pequeños en MAYÚSCULAS de máximo tres palabras sobre cada dato («PROBLEMA PRIORIZADO»). Sin tarjetas anidadas.

## Estado

Etiqueta redondeada con punto y **palabra** (O2): En proceso (`estado-proceso-*`), Logrado (`estado-logrado-*`), Atrasado (`estado-atrasado-*`), neutro (`neutro`). Cada app fija su lista de estados. Para categorías que no son estados (ejes, niveles), usa chips o rótulos, no colores de estado. Contador: número pequeño en `neutro` junto a un título.

## Expandible

Mostrar u ocultar contenido secundario (detalle de un bloque, ayuda, filtros avanzados).

- Indicador integrado al diseño (E2): chevron de línea que gira 180°, signo + que pasa a −, o texto «Ver más / Ver menos». Elige el que mejor calce con la pantalla.
- **Sin triángulos sólidos** (E1). Si usas `<details>/<summary>`, oculta el marcador nativo (`list-style: none` en `summary` y `display: none` en `::-webkit-details-marker`) y pon tu indicador.
- Toda la fila del resumen es tocable (44 px mínimo). El estado abierto/cerrado se anuncia (`aria-expanded`, o `details` nativo).

## Cabecera

Usa una barra superior cuando aporte navegación, contexto o una acción global (E5). En el [Plan de cuidados ECICEP](ejemplos/README.md#plan-de-cuidados-ecicep--ecicep-planpng), la cabecera permite volver al inicio, muestra los datos de la atención y da acceso a la descarga. El título del plan va en el contenido. Si el título basta para orientar a la persona, comienza la pantalla con él.

Cuando uses cabecera, el punto de partida es `superficie` con borde inferior `linea`. Para apps de marca fuerte se puede usar `acento` con texto `sobre-acento`. En ese caso, reserva los bloques grandes de color para la cabecera.

## Menú hamburguesa

Permitido (E3). Botón de 44 × 44 px con el ícono de tres líneas y nombre accesible «Menú». Al tocarlo abre:
- un **menú desplegable** bajo el botón (pocas opciones), o
- una **pantalla de menú** completa con su botón «Cerrar» (muchas opciones).

**Nunca un panel lateral que se desliza** (E4). Cierra con Esc, con el botón o al tocar fuera, y devuelve el foco al botón.

## Navegación inferior

En el celular, de 3 a 4 secciones abajo, al alcance del pulgar. Cada ítem con ícono de línea **y palabra**; la sección actual con `aria-current="page"` y fondo `acento-tinte`. Alto `nav-alto` más el área segura del teléfono. Si la app tiene más de cuatro secciones, usa el menú hamburguesa.

## Campo

Etiqueta visible (pregunta o sustantivo claro), ayuda opcional, control de 48 px con borde `borde-control`, y error que dice qué hacer («Elige quién reevalúa este acuerdo») en `estado-atrasado-texto` con borde de 2 px. Enlaza todo con `for`/`id` y `aria-describedby`. Nunca el placeholder como única etiqueta.

## Revisar y reemplazar texto

Para corregir o copiar una transcripción y, si hace falta, generar otra antes de decidir cuál conservar.

- Mantén el texto vigente y sus ediciones mientras se prepara el nuevo. Al cancelar, recibir un error o elegir «Conservar la anterior», vuelve al texto vigente con sus cambios.
- Muestra el resultado antes de reemplazar el texto. Si el reemplazo borra el anterior o sus ediciones, explica qué se pierde y si se puede deshacer (O3). Ofrece acciones explícitas como «Reemplazar transcripción» y «Conservar la anterior».
- Distingue permiso denegado, resultado vacío y resultado parcial. Explica lo que pasó y ofrece reintentar o volver a la revisión. Si el flujo permite usar el resultado parcial, rotúlalo como incompleto antes de ofrecer el reemplazo.
- Pon «Ejemplo ficticio» junto al campo o al resultado de muestra (O4). Vincula el rótulo al campo con `aria-describedby` o inclúyelo en la etiqueta visible. En la vista de resultado, incorpora el rótulo al encabezado o a la descripción accesible de la región. Al cambiar el origen del texto, actualiza el rótulo.
- Pon el aviso de copia junto al control y anúncialo sin mover el foco, por ejemplo con `role="status"`. Para una vista previa con grabación simulada, identifica ese estado en palabras.

## Aviso

Mensaje del sistema que no bloquea: sin conexión, versión nueva, modo de prueba. Fondo `aviso-fondo`, texto `aviso-texto`, una frase y como máximo una acción de texto. Variante franja de borde a borde bajo la cabecera. Dice qué se conserva («Tu ruta se conserva»). Sin barras de color a un costado.

## Fila densa

Para la variante Densa. Tres columnas: dato de orden (hora, fecha o monto en cifras tabulares, color `acento`), contenido (título completo, meta, chips opcionales) y **una sola** acción de 44 × 44 con `aria-pressed` y nombre accesible. La fila elegida en `acento-tinte`. Tocar el título abre el detalle en un diálogo.

## Estado vacío

Título que dice qué está vacío, una frase que dice cómo llenarlo y, si existe, el botón que lleva a hacerlo. Borde punteado `borde-control`. Sin ilustraciones, emojis ni chistes. Si un filtro no encontró nada, decirlo y ofrecer quitarlo.

## Diálogo

Detalle o confirmación sin perder el lugar de lectura. Fondo oscurecido, caja `superficie` con `radio-lg` y `sombra-dialogo`, título, botón cerrar de 44 px, datos en lista de definición y como máximo dos acciones. Cierra con Esc, botón o toque fuera; devuelve el foco. Sin diálogos dentro de diálogos.

## Instalar (solo apps PWA)

Tarjeta con título, una frase, «Instalar» y «Ahora no». En Chrome, Edge y Android abre el aviso del sistema; en iPhone muestra tres pasos cortos. Solo si la app no está instalada y no se descartó hace poco. Detalle en `pwa.md`.

# Lightweave — instrucciones para agentes de IA

Lightweave es el criterio de diseño de Pablo Aguirre para sus aplicaciones. No es una biblioteca: es un conjunto de reglas, principios y puntos de partida que debes aplicar al diseñar o modificar cualquier interfaz de sus proyectos. Versión: ver `VERSION`.

## Cómo usarlo

1. **Siempre**, antes de tocar una interfaz, lee este archivo y `reglas.md`.
2. **Según la tarea**, lee solo lo que necesites:
   - Pantalla nueva o rediseño → `principios.md` y la sección de `patrones.md` que corresponda.
   - Flujo para revisar texto generado o volver a grabar → [Revisar y reemplazar texto](patrones.md#revisar-y-reemplazar-texto).
   - Colores, letra, espacios o temas → `tokens/README.md` y `tokens/tokens.json`.
   - Lista larga, agenda, catálogo o tabla → «Variante densa» en `patrones.md`.
   - Instalar la app en el celular o el escritorio → `pwa.md` (solo si el proyecto lo pide).
   - Dudas sobre el estilo buscado → `ejemplos/README.md` y `referencias.md`.
3. **Al terminar**, recorre `checklist.md` e informa qué verificaste, qué puntos de partida cambiaste, qué principios rompiste y por qué, y qué quedó pendiente.

## Alcance de una vista previa

Si el encargo es una vista previa aislada con datos ficticios, simula la grabación por defecto. Identifica la simulación en la pantalla y en la entrega. Si el encargo requiere grabación real, confirma según la especificación qué permiso se solicita, dónde se procesa el audio y si se guarda. Aclara con Pablo los puntos que falten antes de habilitar el micrófono.

## Las reglas en una página

**Obligatorias (no se rompen sin aprobación explícita de Pablo):**
1. Accesibilidad WCAG 2.2 AA: contraste, foco visible, zona táctil de 44 px como mínimo, sin scroll horizontal de página y respeto por el movimiento reducido.
2. Nada se comunica solo con color o solo con ícono: siempre con palabra.
3. Las acciones destructivas se confirman diciendo qué se borra y si se puede deshacer.
4. Nada inventado presentado como real: sin logos inventados ni datos reales de personas en ejemplos o pruebas.
5. Recursos de terceros (fuentes, íconos, imágenes, librerías) solo con licencia verificada en su fuente primaria.

**Preferencias estéticas explícitas (siempre se respetan, sin quitar funciones):**
- Sin triángulos sólidos de expansión (▶ ▼), incluido el marcador nativo de `<details>/<summary>`: ocúltalo.
- Expandir y contraer sí: con chevron, signo más o texto. Elige el que mejor se integre; no hay uno obligatorio.
- Menú hamburguesa permitido. Abre un menú desplegable o una pantalla de menú, **nunca un panel lateral que se desliza** (drawer).
- Evita las barras de marca con íconos genéricos. Usa la cabecera para navegación, contexto o una acción global, como en [ECICEP](ejemplos/README.md#plan-de-cuidados-ecicep--ecicep-planpng).
- Justifica los párrafos largos, incluso en campos editables como una transcripción.
- Quita los textos que repiten lo que ya comunica un título, un campo o un botón.

**Principios (romperlos exige justificación escrita):** una idea por pantalla · lo principal primero · calma visual · las mismas palabras siempre · pensado para quien lo usa. Detalle y preguntas de prueba en `principios.md`.

**Puntos de partida (puedes adaptarlos al proyecto e informar el cambio al entregar):** ver `reglas.md`.

## Tu libertad

Adapta los puntos de partida cuando calcen mejor con el proyecto e indica qué cambiaste y por qué. Si te apartas de un principio, justifica por escrito qué cambiaste, qué principio proteges y qué se pierde. Para apartarte de una regla obligatoria, pide aprobación explícita de Pablo antes de hacerlo.

Para cambiar la guía de Lightweave, presenta la propuesta a Pablo. Registra los cambios que apruebe en `decisiones.md`.

## Prioridad cuando hay conflicto

Las reglas obligatorias de Lightweave requieren aprobación explícita de Pablo para cualquier excepción, incluso si la pide el proyecto. Para las demás decisiones, sigue las instrucciones del proyecto (su `CLAUDE.md`, `AGENTS.md` o especificación), luego las preferencias estéticas, los principios y los puntos de partida, en ese orden.

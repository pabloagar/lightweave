# Decisiones

Bitácora de lo que se decidió, cuándo y por qué. Lo más reciente va arriba. Las propuestas de agentes que Pablo acepte se anotan aquí antes de cambiar otros archivos.

## 0.1.1 — 7 de diciembre de 2026

La primera prueba en frío usó una pantalla móvil de revisión de dictado. Pablo pidió recuperar espacio para la transcripción, justificar el texto largo y quitar la instrucción que repetía lo que mostraba la pantalla.

- Evitar las barras de marca con íconos genéricos. ECICEP es la referencia para usar la cabecera como espacio de navegación, contexto y acciones.
- Justificar los párrafos largos de texto corrido, incluso en campos editables como una transcripción.
- Quitar los textos que repiten información visible en títulos, campos o botones.

## 0.1.0 — 7 de diciembre de 2026

Primera versión escrita. Todavía no se ha probado en frío con un agente nuevo.

- **Propósito:** externalizar el criterio de diseño de Pablo para agentes de IA. No es un framework ni una biblioteca de código.
- **Origen:** análisis del CSS y de capturas de cuatro apps (Plan de cuidados ECICEP, Libro PADDS, Mi ruta Sochiradi, La Libreta). No fue una auditoría completa de su código.
- **Niveles de regla:** obligatorias (protegen a las personas), preferencias estéticas (gustos explícitos), principios (criterio, con justificación para romperlos) y puntos de partida (cambian libremente). Se pasó de una primera propuesta de 34 reglas a 5 obligatorias, 4 preferencias estéticas y 5 principios, porque tantas reglas limitaban a los agentes.
- **Referencias:** GOV.UK Design System, Things 3, iA Writer, Linear y Apple Health.
- **Cabecera:** blanca o neutra por defecto; de color como alternativa.
- **Variante densa:** se conservan las soluciones de Mi ruta Sochiradi como variante para apps complejas, no como estilo general.
- **Acento:** un color dominante es punto de partida, no regla obligatoria.
- **PWA:** opcional; aproximadamente el 70 % de las apps de Pablo no la necesitan.
- **Anular en vez de borrar:** punto de partida para apps con historial; no sube a obligatoria.
- **Menú hamburguesa:** permitido. Abre un desplegable o una pantalla de menú, nunca un panel lateral (a Pablo nunca le han gustado los drawers).
- **Expandir y contraer:** sin triángulos sólidos ▶ ▼ ni marcador nativo de `<details>`; con chevron, +/− o texto, a elección del agente.
- **Temas:** Petróleo (por defecto), Niebla y Ciruela, tomados de las paletas del Libro PADDS; estados de ECICEP. Las parejas de texto y fondo cumplen AA en los tres.
- **Foco:** anillo del color `acento` en vez del amarillo del Libro PADDS, que no llegaba a 3:1 sobre blanco.
- **Tipografía:** fuente del sistema por defecto; otras solo con licencia verificada.
- **Fuente de verdad:** este repositorio. El artefacto de Claude «Lightweave» es una vitrina de solo lectura que se actualiza al cerrar cada versión.

## Pendientes

- Capturas del Libro PADDS y La Libreta para `ejemplos/`.
- Verificar licencias de Figtree, Fraunces y Barlow si se quieren ofrecer como opciones.
- Elegir licencia del repositorio (hoy no tiene: todos los derechos reservados por defecto).
- Modo oscuro (no existe todavía).

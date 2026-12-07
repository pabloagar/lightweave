# Lightweave

Sistema de diseño personal de Pablo Aguirre. Su objetivo es **externalizar su criterio de diseño** para que cualquier agente de IA (Claude, Codex u otro) lo aplique al construir sus aplicaciones, sin tener que explicarlo de nuevo en cada proyecto.

No es un framework ni una biblioteca de código: son archivos Markdown, un JSON de tokens y un CSS de referencia opcional.

Busca interfaces **simples, calmadas e intuitivas**. Es fijo en lo que protege a las personas y en el criterio de Pablo, y libre en tipografía, paleta, forma y tecnología.

[Probar la pantalla de revisión de dictado](https://pabloagar.github.io/lightweave/ejemplos/revision-dictado/)

## Qué contiene

| Archivo | Para qué |
|---|---|
| `LIGHTWEAVE.md` | Punto de entrada para agentes: cómo usarlo y las reglas en una página. |
| `reglas.md` | Reglas en cuatro niveles: obligatorias, preferencias estéticas, principios y puntos de partida. |
| `principios.md` | Los cinco principios, con pregunta de prueba y ejemplos de las apps de Pablo. |
| `patrones.md` | Soluciones probadas: botón, tarjeta, expandible, menú, navegación, diálogo, variante densa… |
| `tokens/` | Colores en tres temas (Petróleo, Niebla, Ciruela), letra, espacios y radios. |
| `referencia/componentes.css` | Implementación opcional de los patrones. Copiar, adaptar o ignorar. |
| `ejemplos/` | Capturas anotadas de las apps de origen y antiejemplos. |
| `referencias.md` | Referentes externos y qué se toma de cada uno. |
| `checklist.md` | Revisión antes de entregar una pantalla. |
| `pwa.md` | Cómo hacer instalable una app (solo si se necesita). |
| `decisiones.md` | Bitácora de decisiones y cambios. |
| `VERSION` | Versión actual. |

## Cómo incorporarlo a un proyecto

**Opción recomendada: copiar la carpeta.** Copia el repositorio completo a una carpeta `lightweave/` dentro del proyecto y agrega esta línea al `CLAUDE.md` o `AGENTS.md` del proyecto:

```
Antes de diseñar o modificar cualquier interfaz, lee lightweave/LIGHTWEAVE.md y sigue sus instrucciones.
```

Funciona aunque el agente no tenga acceso a internet. Para actualizar, reemplaza la carpeta; el archivo `VERSION` indica qué versión usa el proyecto.

**Opción por referencia:** si el agente puede leer GitHub, basta con la línea apuntando a este repositorio. No todos los entornos lo permiten, así que la copia es más segura.

## Cómo se actualiza

1. Un agente propone un cambio (con su justificación) o Pablo decide uno.
2. Se anota en `decisiones.md` con fecha y motivo.
3. Se cambia el archivo correspondiente y se sube la versión en `VERSION`.

## Origen

Nace del análisis de cuatro apps de Pablo: Plan de cuidados ECICEP, Libro PADDS, Mi ruta Sochiradi y La Libreta. Las cuatro comparten la misma paleta (fondo tipo papel, tinta casi negra y un acento petróleo) y las mismas decisiones de simplicidad.

## Estado

La versión 0.2.0 incorpora los hallazgos de la prueba en frío con una pantalla móvil de revisión de dictado. Incluye verificaciones para pantallas de poca altura, un patrón para revisar y reemplazar texto, un alcance para las vistas previas y criterios para decidir cuándo pedir aprobación. Ver [las decisiones](decisiones.md#020--7-de-diciembre-de-2026).

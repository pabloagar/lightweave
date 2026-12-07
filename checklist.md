# Checklist antes de entregar

Recorre esta lista al terminar una pantalla o una app. En tu informe, nombra lo que no se cumple y por qué.

## Obligatorias
- [ ] Todo texto pasa 4,5:1 (o 3:1 si es grande) sobre su fondo, en cada tema usado.
- [ ] Bordes de controles, foco e íconos con significado pasan 3:1.
- [ ] El foco de teclado se ve en todos los elementos interactivos.
- [ ] Todo lo tocable mide 44 × 44 px o más.
- [ ] Sin scroll horizontal de página a 320, 375 y 430 px.
- [ ] Con movimiento reducido activado no hay animaciones.
- [ ] Tapando los colores, todo se entiende igual (estados, categorías y acciones con palabra).
- [ ] Toda acción destructiva confirma qué se pierde y si se puede deshacer.
- [ ] No hay logos inventados ni datos reales de personas; los datos de ejemplo están rotulados como sintéticos.
- [ ] Cada fuente, ícono, imagen o librería de terceros tiene su licencia verificada y anotada.

## Preferencias estéticas
- [ ] No hay triángulos sólidos ▶ ▼ ni el marcador nativo de `<details>`.
- [ ] Lo expandible usa chevron, +/− o texto, y se puede abrir y cerrar.
- [ ] Si hay menú hamburguesa, abre un desplegable o una pantalla, no un panel lateral.
- [ ] Si hay cabecera, aporta navegación, contexto o una acción global. Cada ícono tiene una función clara.
- [ ] Los párrafos largos están justificados y se leen bien en los anchos de pantalla probados.
- [ ] Cada texto de ayuda aporta información que la persona necesita para actuar o entender las consecuencias.

## Principios
- [ ] Puedo decir en una frase qué pregunta responde cada pantalla.
- [ ] A 320 × 568 px, probé con contenido representativo y largo. En la primera vista se reconoce en dos segundos cuál es la acción importante.
- [ ] Si la acción mantiene la vista, su confirmación o error se ve junto al control sin desplazamiento adicional.
- [ ] Separé con espacio, no con adornos; un color domina.
- [ ] Lo mismo se llama igual en toda la app.
- [ ] Tamaño y densidad calzan con quienes usan la app.

## Si la pantalla revisa o reemplaza texto

- [ ] Probé el flujo normal, la cancelación y, según corresponda, el permiso denegado y los resultados vacíos y parciales. Al cancelar o reintentar se conserva el texto vigente y sus ediciones.
- [ ] El resultado parcial se identifica como incompleto y el reemplazo explica qué se pierde y si se puede deshacer.
- [ ] El rótulo de muestra está junto al texto y se anuncia al llegar al campo o al resultado con teclado y lector de pantalla.
- [ ] La vista previa indica si la grabación es simulada. Si graba audio real, el permiso, el procesamiento y la conservación corresponden al alcance del proyecto.

## Informe al usuario

- [ ] Qué verifiqué, con anchos y altos de pantalla si corresponde.
- [ ] Qué puntos de partida cambié y por qué.
- [ ] Qué principios rompí, qué principio protegí y qué se pierde.
- [ ] Qué quedó pendiente o fuera del alcance de la prueba, y si la grabación fue real o simulada cuando corresponde.

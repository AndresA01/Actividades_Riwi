# IA · Trayecto 2 · Semana 1

Maqueta navegable de un asistente de conocimiento para coders de Riwi. Autor: **Neider Acevedo**.

La [página del módulo](https://moodle.riwi.io/mod/page/view.php?id=7727) organiza la Semana 1 en misión, aprendizaje, reto, recursos y cierre; no enumera días. Para completar toda la semana, este proyecto ordena el trabajo en cinco jornadas propias. La [entrega en Moodle](https://moodle.riwi.io/mod/assign/view.php?id=8364) solicita una maqueta en HTML y CSS, el flujo de interacción y el registro de una corrección tras probarla con otro equipo.

## Abrir la maqueta

Abre `index.html` en un navegador. Funciona sin instalar paquetes y sin conexión; el enlace al material original de Moodle sí requiere acceso a la plataforma. `docs/fuente.html` conserva dentro del ZIP la fuente resumida que usa la respuesta de ejemplo.

La maqueta usa HTML y CSS para la interfaz y JavaScript local para recorrer los estados. No usa un modelo de IA, no envía datos y no pretende responder preguntas distintas del ejemplo.

## Semana completa

| Jornada | Trabajo | Evidencia |
| --- | --- | --- |
| Día 1 · Comprender | Definir el caso, la persona usuaria, la pregunta de ejemplo y los límites. | Esta guía y `docs/FLUJO.md` |
| Día 2 · Diseñar | Especificar la secuencia de consulta, espera, respuesta, fuente y error. | `docs/FLUJO.md` |
| Día 3 · Maquetar | Construir la interfaz y los cuatro estados. | `index.html`, `styles.css`, `script.js`, `docs/fuente.html` |
| Día 4 · Probar | Ejecutar pruebas propias y, cuando haya disponibilidad, pedir a otro equipo que complete una tarea sin ayuda. | `docs/RESULTADOS_PRUEBAS.md`, `docs/PRUEBA_CON_USUARIOS.md` |
| Día 5 · Corregir y entregar | Corregir el fallo detectado, verificarlo y preparar el ZIP. | Mensaje para campo vacío, salida de pruebas y ZIP de entrega |

Las jornadas son una forma de organizar el trabajo; no son nombres oficiales de actividades de Moodle.

## Criterios cubiertos por la maqueta

- **Conversación de ejemplo:** una pregunta visible, respuesta con fuente enlazada y error honesto.
- **Cuatro estados:** vacío, cargando, respuesta y error, accesibles desde el panel lateral. El botón «Enviar» muestra el recorrido de ejemplo.
- **Aviso de límites:** aparece antes de la maqueta y describe qué no hace este asistente.
- **Control humano:** «Hablar con un coach» lleva a la sección que indica a quién contactar.
- **Flujo de interacción:** se muestra en la página y se detalla en `docs/FLUJO.md`.

## Cómo revisar

1. Abre `index.html` y entra a «Explorar maqueta».
2. Toca la sugerencia «¿Qué estados debe tener la maqueta?»: verás «Pensando…» y luego una respuesta con fuente.
3. Abre la fuente y vuelve a la maqueta.
4. Pulsa «Ver qué ocurre si falla», prueba «Intentar de nuevo» y «Hablar con un coach».
5. Desde el panel lateral abre cada uno de los cuatro estados. Prueba también en pantalla estrecha y con teclado.

## Estado de la evidencia

Las pruebas funcionales propias y la corrección se registran en `docs/RESULTADOS_PRUEBAS.md`. La prueba con **otro equipo** requiere observaciones de una persona real; no se declara realizada mientras no se registre. La revisión visual también sigue pendiente porque el navegador integrado no pudo acceder a la página local.

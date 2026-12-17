# Flujo de interacción

## Caso y persona

Una persona coder de Riwi quiere aclarar un concepto de la Semana 1 de IA del Trayecto 2. Necesita una respuesta breve con fuente verificable y una salida hacia un coach si el asistente falla. La primera versión solo ejemplifica la pregunta «¿Qué estados debe tener la maqueta?».

## Recorrido

```mermaid
flowchart LR
    A[Vacío: sugerencias y límites] --> B[Escribir pregunta]
    B --> C[Cargando: Pensando…]
    C -->|Pregunta de ejemplo| D[Respuesta breve y fuente]
    C -->|Otra pregunta| E[Error honesto]
    D --> F[Verificar fuente]
    D --> E
    E --> B
    E --> G[Hablar con un coach]
```

| Paso | Lo que hace la persona | Respuesta de la interfaz |
| --- | --- | --- |
| Inicio | Lee sugerencias y límites. | Estado vacío, campo de pregunta y aviso visible. |
| Consulta | Escribe o elige la pregunta de ejemplo. | La maqueta muestra la pregunta como mensaje del coder. |
| Espera | Espera la respuesta. | Se muestra «Pensando…»; no queda una pantalla en blanco. |
| Respuesta | Lee la explicación. | Aparece un texto breve con enlace a `fuente.html#estados`. |
| Fallo | Introduce otra pregunta o pulsa «Ver qué ocurre si falla». | Se indica que la maqueta no tiene modelo o que no pudo responder; permite reintentar. |
| Control humano | Elige «Hablar con un coach». | Se desplaza a una sección que identifica al coach o TL del clan y el canal habitual. |

## Decisiones de diseño

- El aviso dice que no hay modelo conectado y pide verificar la fuente. Está antes del campo de pregunta, en un bloque legible.
- La fuente se ofrece junto a la respuesta y se incluye localmente para que pueda abrirse desde un ZIP sin conexión.
- La maqueta rechaza preguntas fuera del ejemplo con un mensaje honesto. Nunca inventa una respuesta nueva.
- La salida hacia un coach queda visible en el estado de error y en la navegación principal.
- Los controles de estado también permiten revisar la maqueta sin esperar el temporizador de demostración.

## Fuentes

- [Módulo T2.2 IA, Semana 1](https://moodle.riwi.io/mod/page/view.php?id=7727).
- [Consigna y rúbrica de entrega](https://moodle.riwi.io/mod/assign/view.php?id=8364).

El material de Moodle es la consigna y fuente temática. Las decisiones de interfaz y el contenido de ejemplo de esta maqueta son elaboración para la actividad.

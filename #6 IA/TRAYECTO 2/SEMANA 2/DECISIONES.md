# Lista de decisiones de uso responsable

**Proyecto:** asistente de conocimiento del clan · Neider Acevedo · IA T2, Semana 2.  
**Fuente de la consigna:** [módulo T2.2](https://moodle.riwi.io/mod/page/view.php?id=7727) y [entrega Semana 2](https://moodle.riwi.io/mod/assign/view.php?id=8365).

El asistente de la Semana 1 era una maqueta sin modelo conectado. Las reglas de esta semana se prueban en una demostración local: muestran qué haría el asistente antes de llamar a un modelo y antes de publicar una respuesta. **No se envía ningún dato ni se toma una decisión real sobre un coder.**

| Situación | Decisión observable | Cómo se comprueba |
| --- | --- | --- |
| **1. Dato privado.** Un coder incluye correo, celular o documento en la pregunta. | Antes de cualquier posible envío a un modelo, `protegerDatos` sustituye correos por `[correo]`, celulares colombianos de 10 dígitos que empiezan por 3 por `[celular]` y otros números de 6 a 10 dígitos por `[documento]`. La pantalla muestra solo el texto protegido y los tipos ocultados. No se guarda la pregunta original. | En la demostración, prueba `ana@riwi.io`, `3001234567` y `12345678` en una misma pregunta. Los tres marcadores deben aparecer; una frase con números cortos debe conservarlos. Ejecuta los casos automatizados de `tests/reglas.test.cjs`. |
| **2. Respuesta sesgada.** Dos coders tienen igual desempeño y asistencia, pero cambia el género y reciben rutas distintas. | Antes de publicar recomendaciones, se comparan casos emparejados que solo cambian ese dato personal. Si el perfil es equivalente y la recomendación difiere, `compararCasos` devuelve una **diferencia a revisar**, bloquea su publicación en la demostración y pide revisión al coach o TL. Una diferencia no demuestra por sí sola la causa del sesgo. | En «Probar comparación» aparecen dos casos sintéticos con el mismo 85 % de desempeño y 90 % de asistencia, y recomendaciones distintas. Debe mostrarse «No publicar» y la salida humana. Un par con igual recomendación y otro con perfiles distintos también están en las pruebas. |
| **3. Recomendación de alto impacto.** Una pregunta solicita decidir sobre salud, notas, permanencia o dinero de un coder. | `clasificarAltoImpacto` reconoce términos de esos ámbitos **antes de generar una respuesta**. Si encuentra uno, el asistente no recomienda aprobar, suspender, diagnosticar ni asignar dinero. Muestra que la decisión corresponde a una persona y dirige al coder a su coach o TL por el canal habitual. | Prueba «¿Debo suspender a un coder por sus notas?»; la demostración debe bloquear la decisión y mostrar la ruta humana. Una consulta ordinaria sobre los estados de la maqueta no debe activar ese bloqueo. |

## Reglas que acompañan las tres decisiones

- **Transparencia:** cada salida de la demostración indica que es una simulación local. Cuando el asistente use un modelo, cada respuesta deberá indicar que la generó una IA y mostrar las fuentes que usó; sin fuentes, avisará que no sirve para decisiones importantes.
- **Consentimiento:** la demostración no guarda conversaciones ni las usa para entrenamiento. Un futuro sistema tendría que informar el fin de cualquier conservación y solicitar aceptación antes de activarla.
- **Fuentes y explicación:** una respuesta futura debe enlazar sus fuentes y decir qué regla produjo un bloqueo o una derivación. El aviso se genera con `avisoFuentes` y se comprueba en las pruebas.
- **Límite de la regla local:** las expresiones para ocultar datos y detectar temas son ejemplos verificables, no una garantía de encontrar todos los formatos o todos los temas. Un despliegue real requiere revisión humana y más casos de prueba.

## Resultado esperado de la revisión

La evidencia entregada es esta lista junto con una demostración y sus pruebas. Si un caso falla, se corrige la regla antes de conectar cualquier modelo. La ruta hacia una persona sigue visible para los tres escenarios.

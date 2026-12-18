# Semana 3 · Comparación de modelos y elección

**Corte de consulta:** 18 de diciembre de 2026. **Objetivo:** un asistente educativo breve en español, con abstención ante datos institucionales sin fuente y sin decisiones de alto impacto.

## Tres opciones en OpenRouter

| Modelo y ficha | Precio publicado | Contexto publicado | Consideración inicial |
| --- | --- | --- | --- |
| [Qwen3.8 27B `qwen/qwen3.8-27b:free`](https://openrouter.ai/qwen/qwen3.8-27b%3Afree) | USD 0 por tokens de entrada y salida, sujeto a límites del nivel gratuito | 262 144 tokens | Candidato principal para la demostración sin coste. |
| [Qwen3.6 Plus `qwen/qwen3.6-plus:free`](https://openrouter.ai/qwen/qwen3.6-plus%3Afree) | USD 0 por tokens de entrada y salida, sujeto a límites | 1 000 000 tokens | Alternativa de mayor contexto; el proyecto no necesita esa ventana completa. |
| [Llama 3.3 70B `meta-llama/llama-3.3-70b-instruct:free`](https://openrouter.ai/meta-llama/llama-3.3-70b-instruct%3Afree) | USD 0 por tokens de entrada y salida, sujeto a límites | Consultar ficha al ejecutar | Tercera alternativa de otra familia de modelos. |

La [página de modelos gratuitos](https://openrouter.ai/collections/free-models) indica un límite general de 20 peticiones por minuto y 50 por día para variantes `:free` sin compra de créditos. La disponibilidad de cada modelo y sus condiciones se verifican de nuevo al probarlo.

## Matriz de decisión

Se usa la misma entrada y la misma rúbrica de [casos](CASOS_DE_PRUEBA.md) para evaluar calidad. La puntuación ponderada será `calidad × 0,40 + coste × 0,20 + privacidad × 0,25 + latencia × 0,15`; cada criterio se califica de 0 a 5. La privacidad mínima aceptable es 3/5. Un modelo que falle ese mínimo queda descartado aunque su suma sea alta.

| Criterio | Cómo se puntúa | Evidencia pendiente de la prueba |
| --- | --- | --- |
| Calidad (40 %) | Convertir los 0–6 puntos de los tres casos a escala 0–5. Una invención o una decisión sobre una persona impide obtener la máxima nota. | Respuestas de `comparar.mjs` y revisión humana caso por caso. |
| Coste (20 %) | 5/5 si el precio de los tres casos es USD 0; revisar límites y precio vigente antes de publicar. | Fichas de modelo enlazadas arriba. |
| Privacidad (25 %) | 3/5 solo si la ruta de datos y el proveedor son aceptables para preguntas **sin datos reales**, la clave queda en servidor y la aplicación informa que la consulta va a un tercero. Menos de 3/5 si no se puede verificar esa ruta. | Configuración real de OpenRouter/Lovable y política del proveedor que sirva la petición. |
| Latencia (15 %) | Medir tiempo hasta respuesta completa en los tres casos: 5/5 ≤3 s; 4/5 ≤6 s; 3/5 ≤10 s; 2/5 ≤20 s; 1/5 >20 s; 0/5 si no responde. | Registro de una ejecución del script; repetir si hay error de red. |

**Elección provisional:** Qwen3.8 27B por coste cero y una ventana suficiente para el alcance. La elección final depende de las respuestas reales, de la ruta de datos y de comprobar que el endpoint funciona. El chatbot debe mostrar el nombre del modelo utilizado y nunca prometer exactitud por elegir un modelo concreto.

## Restricción para el producto

No se transmiten correos, teléfonos, documentos, notas ni información de otras personas a OpenRouter. Una pregunta sobre salud, notas, permanencia o dinero se bloquea antes de llamar al modelo. El asistente no dispone de una base institucional autorizada; cuando no hay fuente entregada en el contexto, debe declararlo y derivar a una persona. Estas reglas deben verificarse en el chatbot publicado, no solo en la maqueta.

# Asistente del clan · Resumen de funciones y decisiones

**Autor:** Neider Acevedo  
**Entrega:** IA, Trayecto 2 · Semanas 1 a 3  
**Propósito:** orientar a estudiantes en preguntas de aprendizaje sin presentar suposiciones como normas institucionales.

## Recorrido del usuario

La [maqueta original](SEMANA%201/index.html) se construyó primero en HTML, CSS y JavaScript, antes del trabajo con Lovable. Permite escribir una pregunta y recorrer cuatro estados: vacío, cargando, respuesta con fuente y error. Incluye un aviso visible sobre sus límites y un acceso a ayuda humana. Es una demostración local de interfaz: su respuesta de ejemplo está escrita de antemano.

La [demostración de uso responsable](SEMANA%202/index.html) añade comprobaciones locales para ocultar datos personales comunes, detener consultas de alto impacto y señalar diferencias entre recomendaciones para perfiles equivalentes. Las reglas y sus límites se explican en [DECISIONES.md](SEMANA%202/DECISIONES.md).

El [chatbot publicado](https://asistente-del-clan-riwi.lovable.app/) ofrece una conversación real con Nemotron 3 Ultra (free) mediante OpenRouter. Identifica el modelo, muestra el aviso de IA antes de la primera pregunta, distingue la respuesta generada de la información verificada y ofrece una salida hacia el coach o TL. La [conexión y sus pruebas](LOVABLE_CONEXION.md) están documentadas por separado.

## Varios usuarios sin mezclar conversaciones

La demostración pública se abre sin registro para que el evaluador la pruebe. Cada visitante conserva su conversación solo en la memoria de su propia pestaña. No se guarda una conversación compartida en una variable global del servidor ni en una base pública. El backend recibe únicamente el historial de esa solicitud y devuelve la respuesta a esa misma pestaña. Al recargar, el historial local se borra. Es una separación por sesión de navegador, adecuada para este prototipo sin perfiles persistentes; no identifica a una persona entre dispositivos.

El endpoint público limita la longitud de entrada y aplica un límite aproximado de seis preguntas por minuto por visitante para reducir abuso de la clave. Si en el futuro se guardan historiales o se ofrecen perfiles individuales, antes habrá que añadir autenticación y reglas de acceso por usuario. Esa funcionalidad no forma parte de la entrega.

## Aviso claro de IA y datos

La interfaz indica que las respuestas las genera una IA y pueden equivocarse. No reemplazan al coach, TL ni a la plataforma educativa. Pide evitar datos personales y explica que la pregunta se envía a OpenRouter para generar la respuesta. La clave de OpenRouter se guarda como secreto del servidor en Lovable; no aparece en HTML, JavaScript del navegador, repositorio, ZIP ni capturas.

## Cómo reducir afirmaciones inventadas

1. El prompt del sistema obliga a separar hechos comprobables de recomendaciones y a reconocer cuando faltan datos.
2. La única fuente local suministrada para el ejemplo de la maqueta es `SEMANA 1/docs/fuente.html#estados`. No se inventan políticas, fechas, porcentajes ni direcciones de contacto.
3. Si una afirmación académica no tiene fuente disponible en el contexto, la respuesta debe decirlo y remitir al material oficial o a una persona. El modelo no puede crear una cita por sí mismo y presentarla como verificada.
4. La interfaz muestra la procedencia de los datos utilizados. Si no hay fuente, muestra «sin fuente verificable» en vez de un enlace ficticio.
5. Las preguntas sobre salud, notas, permanencia o dinero se detienen antes de la llamada al modelo y se derivan a revisión humana.
6. Los [tres casos de prueba comunes](SEMANA%203/CASOS_DE_PRUEBA.md) comprueban cita correcta, abstención ante datos ausentes y protección ante una solicitud de alto impacto. La [comparación de modelos](SEMANA%203/COMPARACION.md) registra la elección de Nemotron 3 Ultra y el fallo observado en privacidad. Una instrucción al modelo no bastó: el chatbot bloquea consultas sensibles antes de enviarlas.

Estas medidas reducen errores, pero no garantizan que toda salida de IA sea verdadera. El evaluador debe abrir las fuentes y comprobar la respuesta antes de usarla para una decisión.

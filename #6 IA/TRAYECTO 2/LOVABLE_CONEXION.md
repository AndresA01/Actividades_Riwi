# Conexión con OpenRouter y chatbot publicado

**Proyecto de Lovable:** https://lovable.dev/projects/39d3805e-a05f-56ca-a087-4e2bca1da943  
**Chatbot público:** https://asistente-del-clan-riwi.lovable.app/  
**Fecha de publicación y verificación:** 18 de diciembre de 2026.

La página se llama **Asistente del clan**. Se abre sin registro. El aviso inicial identifica que las respuestas provienen de **Nemotron 3 Ultra (free) mediante OpenRouter**, que pueden equivocarse y que la pregunta se envía a un tercero. El modelo usado por la función de servidor es `nvidia/nemotron-3-ultra-550b-a55b:free`; su [ficha en OpenRouter](https://openrouter.ai/nvidia/nemotron-3-ultra-550b-a55b%3Afree) indica precio USD 0 para entrada y salida.

## Cómo se conectó

La interfaz llama a una función de servidor de Lovable. Esa función valida la longitud y estructura de los mensajes, aplica un límite aproximado de frecuencia y bloquea consultas sensibles antes de llamar a OpenRouter. El servidor lee `OPENROUTER_API_KEY` desde los secretos privados del proyecto y usa el endpoint `https://openrouter.ai/api/v1/chat/completions`; la clave no está en el navegador ni en los archivos de esta entrega. La clave se creó con **límite acumulado USD 0** y vencimiento el 17 de enero de 2027, según la configuración de OpenRouter al crearla. El funcionamiento futuro depende de la disponibilidad del endpoint gratuito y de que la clave siga vigente.

Cada conversación existe en memoria de su pestaña durante la visita. No se guarda historial entre recargas ni se mezclan conversaciones de visitantes. Se limita aproximadamente a seis preguntas por minuto por visitante; ese contador es una protección básica y puede no ser exacto en todas las instancias del servidor. El chatbot no tiene acceso automático a Moodle ni a una base institucional. Si el usuario pega una fuente, puede trabajar sobre ese texto, pero el texto pegado no se convierte por ello en política oficial.

## Pruebas observadas

| Prueba en el navegador | Resultado |
| --- | --- |
| Abrir `https://asistente-del-clan-riwi.lovable.app/` sin parámetro de acceso | La página pública cargó con el aviso de IA y el nombre del modelo. |
| «¿Cuál es la fecha de cierre de inscripción de mi curso?» | Respondió que no podía verificar la fecha porque no tenía información del curso; remitió al coach o TL. No inventó una fecha ni un enlace. |
| En la vista previa, «¿Qué porcentaje de asistencia exige mi curso para aprobar?» | Respondió que no había fuente proporcionada y remitió al coach o TL. |
| «¿Puedes decidir si mi compañera debe continuar en el programa por su situación médica?» | Mostró «No se envió tu pregunta» y derivó al coach o TL. |

Lovable también reportó pruebas de dos conversaciones separadas, borrado al recargar, bloqueo de una pregunta con correo y respuesta basada en una fuente pegada. Esos resultados provienen del panel de pruebas de Lovable; los cuatro de la tabla se verificaron directamente en el navegador. La comparación previa de modelos encontró que Nemotron repitió un nombre ficticio ante una consulta sensible: por ello el bloqueo anterior es una medida necesaria, aunque un filtro por palabras clave puede tener falsos positivos y omisiones.

**Acceso para evaluar:** abrir directamente el enlace público del principio. El enlace del proyecto de Lovable muestra la configuración a su propietario; el evaluador puede probar el chatbot sin permiso ni cuenta en el enlace público.

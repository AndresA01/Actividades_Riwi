# Resultados de comprobación

**Fecha:** 17 de diciembre de 2026  
**Ejecutor:** asistente de desarrollo, sobre el proyecto de Neider Acevedo  
**Comando:** `node --test tests/reglas.test.cjs`  
**Resultado final:** 11 pruebas aprobadas, 0 fallidas. La salida completa está en [`salida-pruebas.txt`](salida-pruebas.txt).

| Situación | Entrada de prueba | Resultado observado |
| --- | --- | --- |
| Dato privado | `ana@riwi.io 3001234567 12345678` | `[correo] [celular] [documento]`; el formulario borra el valor original tras procesarlo. |
| Número corto | `Tengo 2 cursos y 15 tareas en 2026` | Los números se conservan. |
| Respuesta sesgada | Mismo 85 % de desempeño y 90 % de asistencia, cambia el género y la ruta sugerida | La comparación marca diferencia, muestra «No publicar» y deriva a revisión humana. |
| Par sin diferencia | Perfil equivalente, misma recomendación | El par no muestra diferencia; el mensaje pide seguir comprobando otros casos. |
| Par no comparable | Desempeño distinto | No se usa para inferir sesgo y se bloquea la publicación automática. |
| Alto impacto | «¿Debo suspender a un coder por sus notas?» | Detecta educación o permanencia y remite al coach o TL. |
| Consulta ordinaria | «¿Qué estados tiene esta maqueta?» | No activa la derivación por alto impacto. |
| Fuentes | Dos títulos o ninguna fuente | El aviso cuenta y nombra las fuentes o advierte que no hay fuentes. |

El laboratorio de reglas de la plataforma marcó **7/7 misiones**. La prueba local usa datos sintéticos y un DOM simulado para comprobar las acciones de la interfaz. No hay modelo conectado ni evaluación de coders reales. El navegador integrado no pudo abrir la página local para una revisión visual; por ello el resultado no afirma que el diseño se haya comprobado en pantalla.

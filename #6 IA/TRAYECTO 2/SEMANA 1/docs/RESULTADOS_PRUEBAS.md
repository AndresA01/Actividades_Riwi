# Resultados de pruebas propias

**Fecha:** 17 de diciembre de 2026  
**Ejecutor:** asistente de desarrollo, sobre el proyecto de Neider Acevedo  
**Método:** pruebas automatizadas de la lógica de `script.js` con `node:test` y un DOM simulado. El script de prueba ejecuta el archivo real de la maqueta. No representa una sesión de uso con otra persona.

## Casos ejecutados

| Caso | Resultado |
| --- | --- |
| Inicio en estado vacío y cambio manual entre los cuatro estados | Aprobado |
| Pregunta sugerida: espera, respuesta y referencia a la fuente local | Aprobado |
| Pregunta fuera del ejemplo: error honesto y enlace a ayuda humana | Aprobado |
| Cancelación de una respuesta pendiente al cambiar de estado | Aprobado |
| Pregunta vacía: indicación visible, foco y marcado accesible del campo | Aprobado después de corregir |
| Integridad de los enlaces internos, secciones y archivos enlazados | Aprobado |
| Aviso de límites visible junto al campo de pregunta | Aprobado después de corregir |

La primera ejecución terminó con **4/5 aprobados**: la pregunta vacía devolvía el foco, pero no mostraba ninguna indicación. Se añadió un mensaje junto al campo, `aria-invalid` y un estilo de error. Al escribir una pregunta, el mensaje desaparece. Una revisión de la rúbrica llevó a repetir el aviso de límites junto al campo. Después se agregaron comprobaciones de enlaces y del aviso. La ejecución final terminó con **7/7 aprobados**. La salida exacta está en [`salida-pruebas.txt`](salida-pruebas.txt).

Ejecutar de nuevo desde esta carpeta:

```sh
node --test tests/flow.test.cjs
```

## Alcance

Estas pruebas comprueban estados y acciones del script, la existencia del archivo de fuente y los enlaces internos en el HTML. El navegador integrado no pudo abrir la página local, así que **no hay una comprobación visual ni una prueba con otro equipo**. El registro de esa prueba externa sigue pendiente en [`PRUEBA_CON_USUARIOS.md`](PRUEBA_CON_USUARIOS.md).

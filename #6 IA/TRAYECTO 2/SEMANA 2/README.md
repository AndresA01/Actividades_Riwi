# IA · Trayecto 2 · Semana 2

**Autor:** Neider Acevedo  
**Tema:** IA responsable desde el inicio  
**Asistente:** el asistente de conocimiento para coders definido en la [Semana 1](../SEMANA%201/README.md)

La [entrega de Moodle](https://moodle.riwi.io/mod/assign/view.php?id=8365) pide una lista de decisiones concretas y comprobables para un dato privado, una respuesta sesgada y una recomendación de alto impacto. La lista principal está en [`DECISIONES.md`](DECISIONES.md). La demostración local de [`index.html`](index.html) permite comprobar esas decisiones sin enviar datos a una API.

## Abrir y comprobar

1. Abre `index.html` en un navegador. Funciona sin instalar paquetes ni conexión.
2. Prueba los tres casos preparados: dato privado, diferencia entre recomendaciones y pregunta de alto impacto.
3. Para ejecutar las pruebas automatizadas, usa `node --test tests/reglas.test.cjs` desde esta carpeta. La última salida se adjunta en `docs/salida-pruebas.txt`.

La demostración no usa un modelo de IA. El detector de datos es una regla local de ejemplo; antes de usar un modelo real habría que revisar formatos adicionales y validar la protección con datos sintéticos.

## Organización de la semana

El [módulo T2.2](https://moodle.riwi.io/mod/page/view.php?id=7727) organiza la semana en misión, aprendizaje, reto, recursos y cierre; esta tabla es nuestra organización de cinco jornadas, no un calendario oficial.

| Jornada | Resultado |
| --- | --- |
| 1 · Comprender | Tres situaciones, riesgos y personas afectadas identificados. |
| 2 · Decidir | Reglas antes y después de una respuesta, con salida humana, en `DECISIONES.md`. |
| 3 · Aplicar | Demostración local en `index.html`, `app.js` y `reglas.js`. |
| 4 · Comprobar | Casos automatizados y resultados en `tests/` y `docs/`. |
| 5 · Entregar | Archivo ZIP con la lista, la demostración y las pruebas. |

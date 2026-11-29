# Taller DOM y eventos en JavaScript

Quince ejercicios prácticos para aprender a conectar HTML con JavaScript mediante el DOM. Cada página responde a una acción del usuario —como escribir, seleccionar, hacer clic o enviar un formulario— sin necesitar backend ni instalar dependencias.

[**Abrir la portada del taller**](index.html)

## Cómo empezar

1. Abre `index.html` en un navegador moderno.
2. Selecciona un ejercicio desde la portada.
3. Prueba la interacción descrita en la página.

También puedes abrir la carpeta en Visual Studio Code y usar Live Server para recargar la página automáticamente mientras editas. No hace falta `npm install`, un servidor de backend ni configuración adicional.

## Ejercicios

| # | Ejercicio | Qué practicarás |
|---:|---|---|
| 01 | Saludo personalizado | Enviar un formulario, leer un campo y mostrar un saludo con validación. |
| 02 | Contador de clics | Incrementar y reiniciar un contador; destacar el número al llegar a 10. |
| 03 | Vista previa de texto | Sincronizar un texto con lo que se escribe, letra por letra. |
| 04 | Cambiador de color | Responder a un cambio de selección y actualizar el fondo de una tarjeta. |
| 05 | Mensaje al presionar Enter | Detectar `keydown`, agregar una tarea y dejar el campo listo para otra. |
| 06 | Calculadora de IMC | Validar peso y estatura y calcular el resultado con dos decimales. |
| 07 | Verificador de contraseña | Mostrar una pista de longitud en vivo con tres niveles de color. |
| 08 | Lista de compras | Agregar y quitar productos, rechazar entradas vacías y mantener el resto de la lista. |
| 09 | Tarjeta de perfil en vivo | Reflejar nombre y profesión; actualizar la foto desde una URL válida. |
| 10 | Semáforo interactivo | Encender una luz a la vez y presentar el mensaje correspondiente. |
| 11 | Formulario de registro | Validar nombre, correo y edad sin recargar la página. |
| 12 | Tabla de multiplicar | Crear una tabla HTML del 1 al 10 y reemplazar el resultado anterior. |
| 13 | Galería de imágenes | Cambiar la imagen principal, el título y la miniatura activa. |
| 14 | Calculadora de presupuesto | Registrar gastos, actualizar el saldo y señalar cuando se supera el presupuesto. |
| 15 | Gestor de tareas | Asignar prioridad, completar, eliminar y filtrar tareas; contar las pendientes. |

## Estructura

Cada ejercicio es independiente y contiene su propia página, hoja de estilos y archivo JavaScript:

```text
taller-DOM/
├── index.html
├── README.md
├── ejercicio-01/
│   ├── index.html
│   ├── css/estilos.css
│   └── js/app.js
├── ...
└── ejercicio-15/
    ├── index.html
    ├── css/estilos.css
    └── js/app.js
```

Los ejercicios 9 y 13 también incluyen una carpeta `assets/`: el perfil trae un retrato local de ejemplo y la galería contiene sus tres ilustraciones SVG.

## Conceptos que se practican

- Selección y actualización de elementos del DOM.
- Eventos `click`, `input`, `change`, `keydown` y `submit`.
- Validación y mensajes de error dentro de la página.
- Creación, actualización y eliminación de nodos.
- Estado en memoria para contadores, listas, gastos y tareas.
- Etiquetas, foco visible y anuncios accesibles para los resultados.

Los datos de los ejercicios se mantienen en la página y se reinician al recargarla. No se guardan en un servidor.

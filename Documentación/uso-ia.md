# Registro del uso de inteligencia artificial

## Día 1 - Configuración inicial

### Prompt
Solicité ayuda para planificar y desarrollar paso a paso
una API REST con Express y PostgreSQL, considerando
mi nivel principiante.

### Resultado
La IA proporcionó un calendario de trabajo de siete días,
una estructura de carpetas y orientación para configurar
Node.js, Express y las variables de entorno.

### Aplicación
Implementé la configuración inicial del proyecto
siguiendo las instrucciones proporcionadas.

### Configuración de PostgreSQL

**Prompt:**
Solicité orientación para crear las tablas authors y posts,
generar datos de prueba y conectar Express con PostgreSQL.

**Resultado:**
La IA proporcionó ejemplos de scripts SQL, restricciones,
claves foráneas, consultas CRUD y configuración de pg Pool.

**Aplicación:**
Creé la base de datos miniblog, personalicé los datos
de prueba, corregí errores de sintaxis y comprobé
la conexión entre Express y PostgreSQL.

## Día 2 — Desarrollo del CRUD de autores

### Objetivo

Implementar los cinco endpoints correspondientes a la gestión de autores mediante Express y PostgreSQL.

### Prompts utilizados

- Solicité orientación paso a paso para desarrollar el CRUD de autores.
- Solicité explicaciones sobre la estructura de servicios, controladores y rutas.
- Compartí mi código para identificar errores en la declaración de funciones.
- Solicité ayuda para resolver errores HTTP 404 y 500 durante las pruebas del endpoint POST.
- Solicité instrucciones para verificar los endpoints mediante curl.

### Resultados obtenidos

- Implementación de GET, POST, PUT y DELETE.
- Uso de consultas SQL parametrizadas.
- Manejo de parámetros mediante req.params.
- Recepción de datos mediante req.body.
- Validación de campos obligatorios, identificadores y correos duplicados.
- Manejo de códigos de respuesta HTTP.

### Errores identificados y solucionados

| Error | Solución |
|---|---|
| Función exportada dentro de otra función | Separar las funciones. |
| Ejecución de npm desde la carpeta incorrecta | Acceder a Desarrollo. |
| Parámetro dinámico incompleto | Cambiar /: por /:id. |
| Error 404 en POST | Utilizar router.post en lugar de router.get. |
| Error 500 al crear un autor | Agregar la coma entre los argumentos de pool.query. |
| Error de escritura en res.satus | Corregir a res.status. |

### Aplicación de la IA

Utilicé la IA como herramienta de acompañamiento durante el desarrollo, para comprender la estructura del backend, identificar errores, corregir el código y realizar pruebas manuales de funcionamiento.
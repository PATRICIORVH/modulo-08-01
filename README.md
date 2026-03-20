# Ejercicio Práctico - Fundamentos de API REST con Express: recursos “usuarios” y “productos”

En este trabajo hice una aplicación con **Node.js** y **Express** para practicar lo básico de una **API REST** usando dos recursos: **usuarios** y **productos**.

La idea principal fue hacer rutas para poder listar usuarios y productos, y también ver el detalle de cada uno usando su `id`.

Además, como en la referencia salía una parte visual, también hice un frontend simple con una portada, una vista para usuarios y otra para productos, para poder ver la información desde el navegador.



## Paso 1: crear estructura del proyecto

Primero preparé la carpeta del proyecto en **Node.js** e instalé las dependencias necesarias para trabajar.

También creé los archivos principales para el backend:

- `index.js`
- `usuarios.json`
- `productos.json`

![Estructura del proyecto](img/01.estructura-proyecto.png)



## Paso 2: configurar servidor y levantar la aplicación

Después configuré el servidor con **Express** en el archivo `index.js`.

También instalé **nodemon** para ejecutar el proyecto más fácil en modo desarrollo.

Al ejecutar el proyecto, el servidor quedó funcionando en:

`http://localhost:3000`

![Servidor corriendo](img/02.servidor-corriendo.png)



## Paso 3: listar usuarios

Luego probé la ruta:

`GET /api/v1/usuarios`

Esta ruta muestra la lista completa de usuarios en formato JSON.

![GET usuarios](img/03.get-usuarios.png)



## Paso 4: ver detalle de usuario por ID

Después probé la ruta:

`GET /api/v1/usuarios/:id`

Esta ruta sirve para ver un usuario específico según su `id`.

Por ejemplo, al consultar el usuario con `id = 2`, la API muestra los datos de **Luis**.

![GET usuario por ID](img/04.get-usuario-por-id.png)



## Paso 5: listar productos

Luego probé la ruta:

`GET /api/v1/productos`

Esta ruta muestra la lista completa de productos en formato JSON.

Cada producto tiene estos datos:

- `id`
- `nombre`
- `precio`

![GET productos](img/05.get-productos.png)



## Paso 6: ver detalle de producto por ID

Después probé la ruta:

`GET /api/v1/productos/:id`

Esta ruta sirve para ver el detalle de un producto según su `id`.

Por ejemplo, al consultar el producto con `id = 3`, la API muestra la información del **Monitor**.

![GET producto por ID](img/06.get-producto-por-id.png)



## Paso 7: manejar error 404 en la API

También probé qué pasaba cuando se consulta un `id` que no existe.

Por ejemplo, al entrar a:

`GET /api/v1/usuarios/99`

la API responde con un mensaje indicando que el usuario no fue encontrado.

![Error 404 usuario](img/07.error-404-usuario.png)



## Paso 8: crear frontend base

Como la referencia visual mostraba una demo con una parte gráfica, después agregué una carpeta `public` para mostrar archivos estáticos desde Express.

Dentro de esa carpeta dejé los archivos del frontend:

- `index.html`
- `usuarios.html`
- `productos.html`
- `styles.css`
- `usuarios.js`
- `productos.js`

Con esto quedó lista la base visual del trabajo.

![Carpeta public](img/08.carpeta-public.png)



## Paso 9: crear portada de la demo

Luego hice una página principal para mostrar la demo de la API.

En esta portada aparecen los dos recursos del trabajo:

- usuarios
- productos

También aparecen sus endpoints y botones para entrar a cada vista.

![Portada demo API](img/09.portada-demo-api.png)



## Paso 10: crear vista para listar usuarios

Después hice una vista para usuarios en `usuarios.html`.

Desde esta página se puede consumir el endpoint:

`GET /api/v1/usuarios`

y mostrar los datos en una tabla dentro del navegador.

![Vista usuarios lista](img/10.vista-usuarios-lista.png)



## Paso 11: ver detalle de usuario por ID en el frontend

En la misma vista de usuarios también agregué un campo para ingresar un ID y consultar el detalle usando:

`GET /api/v1/usuarios/:id`

Al ingresar el ID `2`, se muestra el detalle del usuario en la misma página.

![Vista usuarios detalle](img/11.vista-usuarios-detalle.png)



## Paso 12: crear vista para listar productos

Después hice una vista para productos en `productos.html`.

Desde esta página se puede consumir el endpoint:

`GET /api/v1/productos`

y mostrar la información en una tabla.

![Vista productos lista](img/12.vista-productos-lista.png)



## Paso 13: ver detalle de producto por ID en el frontend

En la vista de productos también agregué un campo para consultar un producto específico por ID usando:

`GET /api/v1/productos/:id`

Al ingresar el ID `3`, se muestra el detalle del producto en la misma página.

![Vista productos detalle](img/13.vista-productos-detalle.png)



## Paso 14: manejar error 404 en la vista visual

Y por último también probé el manejo de errores en el frontend.

Al ingresar un ID que no existe, por ejemplo `99`, la página muestra el mensaje de error correspondiente.

![Vista error 404](img/14.vista-error-404.png)



## Archivos

- `index.js`: contiene el servidor y las rutas de la API.
- `usuarios.json`: guarda los datos de ejemplo de usuarios.
- `productos.json`: guarda los datos de ejemplo de productos.
- `public/index.html`: portada principal.
- `public/usuarios.html`: vista para usuarios.
- `public/productos.html`: vista para productos.
- `public/styles.css`: estilos del frontend.
- `public/usuarios.js`: lógica para usuarios.
- `public/productos.js`: lógica para productos.
- `img/`: carpeta con las capturas.
- `.gitignore`: archivo para ignorar `node_modules`.



## Autor

Patricio Valenzuela



## Repositorio GitHub

https://github.com/PATRICIORVH/modulo-08-01
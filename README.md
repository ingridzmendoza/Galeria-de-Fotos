# Galería de Fotos Interactiva

## Descripción

Este proyecto consiste en el desarrollo de una **galería de fotos
interactiva** utilizando Angular.\
La aplicación permite visualizar imágenes en formato grid, agregar
nuevas fotos mediante un formulario, dar "me gusta" a las imágenes y
eliminarlas cuando sea necesario.

La información se mantiene durante la sesión del navegador utilizando
`sessionStorage`, por lo que no se requiere una base de datos.

Este proyecto simula una funcionalidad solicitada por un cliente dentro
de una agencia digital, enfocada en mejorar la interacción del usuario
con el contenido visual.

------------------------------------------------------------------------

## Tecnologías utilizadas

-   Angular 21
-   TypeScript
-   HTML
-   CSS
-   Angular Forms
-   SessionStorage

------------------------------------------------------------------------

## Funcionalidades

La aplicación incluye las siguientes características:

-   Visualización de fotos en formato **grid**
-   Agregar nuevas fotos mediante un **formulario**
-   Sistema de **Me gusta (likes)** por foto
-   Eliminación de fotos
-   Contador total de likes en toda la galería
-   Persistencia de datos durante la sesión del navegador

------------------------------------------------------------------------

## Estructura del proyecto
```
src/
 ├── app/
 │    ├── app.ts
 │    ├── app.html
 │    ├── app.css
 │
 ├── main.ts
 └── index.html
```
------------------------------------------------------------------------

## Instalación y ejecución

1.  Instalar dependencias
```
npm install
```

2.  Ejecutar el servidor de desarrollo
```
ng serve
```

3.  Abrir el navegador en:
```
http://localhost:4200
```
------------------------------------------------------------------------

# Evidencia
## Grid
![grid](public/assets/grid.png)

## Agregar
![agregar](public/assets/agregar.png)

## Agregado
![agregado](public/assets/agregado.png)

## Eliminar (Everest)
![eliminar](public/assets/eliminar.png)

## Likes
![likes](public/assets/likes.png)
# Gifts for Fifas

Tienda web hecha con Vue 3 y Vite para mostrar jerseys retro, articulos deportivos, productos firmados, ediciones limitadas, eventos y servicios relacionados con memorabilia futbolera.

## Requisitos

- Node.js 18 o superior
- npm

## Instalacion

Instala las dependencias del proyecto:

```bash
npm install
```

## Correr en desarrollo

Levanta el servidor local de Vite:

```bash
npm run dev
```

Despues abre la URL que aparece en la terminal. Normalmente sera:

```text
http://localhost:5173/
```

## Crear build de produccion

Genera los archivos optimizados en la carpeta `dist`:

```bash
npm run build
```

## Previsualizar el build

Despues de generar el build, puedes revisarlo localmente con:

```bash
npm run preview
```

## Estructura principal

```text
src/
  assets/       Imagenes y recursos visuales
  components/   Componentes reutilizables
  data/         Datos del catalogo y productos
  router/       Rutas de Vue Router
  views/        Vistas principales de la pagina
  App.vue       Layout principal
  main.js       Entrada de la aplicacion
  style.css     Estilos globales
```

## Tecnologias

- Vue 3
- Vite
- Vue Router
- Bootstrap

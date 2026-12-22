# 🎬 New Searcher

link: https://new-searcher-green.vercel.app/

Aplicación web de búsqueda de películas construida con **React**, **TypeScript**, **Vite** y **Tailwind CSS**, conectada a la API de **The Movie Database (TMDB)**. Permite explorar las películas populares del momento, buscar títulos en tiempo real y consultar los detalles completos de cada película en una interfaz moderna y responsiva.

---

## ✨ Características

- **Vista de inicio (`HomePage`)**: Muestra un top de películas populares junto con el buscador principal.
- **Búsqueda de películas (`ResultsPage`)**: Resultados organizados en una cuadrícula de dos columnas (`grid-cols-2`), con navegación rápida de regreso al inicio y manejo seguro de pósters faltantes mediante un **SVG inline** (`data:image/svg+xml`) y evento `onError`.
- **Vista de detalles (`FinalView`)**: Información detallada de la película seleccionada (título, título original, idioma, fecha de estreno, sinopsis, calificación promedio, popularidad y conteo de votos) con botón para volver a los resultados.
- **Tipado estricto con TypeScript**: Interfaces definidas para los resultados y estados de la aplicación, manejo seguro de valores nulos con encadenamiento opcional (`?.`) y fusión nula (`??`).
- **Diseño oscuro responsivo**: Estilizado con Tailwind CSS usando una paleta en tonos `slate` con bordes sutiles, sombras y transiciones suaves.

---

## 🛠️ Tecnologías utilizadas

- **[React](https://react.dev/)** – Librería para construir la interfaz de usuario.
- **[TypeScript](https://www.typescriptlang.org/)** – Tipado estático para mayor seguridad y mantenibilidad.
- **[Vite](https://vite.dev/)** – Entorno de desarrollo rápido y empaquetador.
- **[Tailwind CSS](https://tailwindcss.com/)** – Framework de utilidades para estilos.
- **[TMDB API](https://www.themoviedb.org/documentation/api)** – Fuente de datos para películas populares, búsquedas y detalles.

---

## 📂 Estructura del proyecto

```text
new-searcher/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── HomePage.tsx      # Vista principal y películas populares
│   │   ├── ResultsPage.tsx   # Cuadrícula de resultados de búsqueda
│   │   └── FinalView.tsx     # Vista de detalles de la película seleccionada
│   ├── services/
│   │   └── tmdb.tsx          # Llamadas a la API de TMDB y constantes (BASE_URL)
│   ├── types/
│   │   └── index.ts          # Tipos e interfaces (PageState, Movie, QueryResults)
│   ├── App.tsx               # Estado global y navegación entre vistas
│   ├── index.css             # Estilos globales y configuración de Tailwind
│   └── main.tsx              # Punto de entrada de React
├── .env                      # Variables de entorno (no incluido en el repo)
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts


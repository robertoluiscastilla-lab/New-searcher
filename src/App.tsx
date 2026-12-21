import {useState, useEffect} from 'react'
import {HomePage} from './components/HomePage'
import type {PageState, Movie} from './types'; 
import {getTopMovies} from "./services/tmdb.tsx"

function App() {

    const [pageState, _setPageState] = useState<PageState>("home")
    const [topMovies, setTopMovies] = useState<Movie[]>([]);

useEffect(() => {
  let cancelled = false;

  async function loadTopMovies() {
    try {
      const movies = await getTopMovies();
      if (!cancelled) {
        setTopMovies(movies);
      }
    } catch (error) {
      if (!cancelled) {
        console.error("Error cargando el Top 3:", error);
      }
    }
  }

  loadTopMovies();

  return () => {
    cancelled = true;
  };
}, []);



  return (
   <div className="layout-container ">
      {pageState=="home" && <HomePage topMovies={topMovies} />}
    </div>
  );
}

export default App;

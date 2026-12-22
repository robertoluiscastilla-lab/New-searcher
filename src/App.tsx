import {useState, useEffect} from 'react'
import {HomePage} from './components/HomePage'
import {ResultsPage} from './components/ResultsPage.tsx';
import {FinalView} from './components/FinalView.tsx';
import type {PageState, Movie, QueryResults} from './types'; 
import {getTopMovies, findMovies} from "./services/tmdb.tsx"

function App() {

    const [pageState, setPageState] = useState<PageState>("home")
    const [topMovies, setTopMovies] = useState<Movie[]>([]);
    const [query, setQuery] = useState("");
    const [searchResults, setSearchResults] = useState<QueryResults[]>([]) ;
    const [finalMovieDetails, setFinalMovieDetails] = useState<QueryResults | null>(null)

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

async function handleSearchSubmit():Promise<void> {

  const cleanQuery = query.trim();

  if (!cleanQuery) return;

  setPageState("results");

  const results = await findMovies(cleanQuery);

  setSearchResults(results);
  
}


  return (
   <div className="layout-container bg-slate-950">
      {pageState=="home" && <HomePage topMovies={topMovies} query={query} setQuery={setQuery} handleSearchSubmit={handleSearchSubmit}/>}
      {pageState=="results" && <ResultsPage searchResults={searchResults} onBack={() => setPageState("home")} setFinalMovieDetails={setFinalMovieDetails} setPageState={setPageState}/>}
      {pageState=="finalView" && <FinalView finalMovieDetails={finalMovieDetails} onBack={() => setPageState("results")} />}
    </div>
  );
}

  export default App;

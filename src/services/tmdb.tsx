import type { Movie, TmdbMovieResponse, QueryResults} from "../types"

export const BASE_URL = "https://image.tmdb.org/t/p/w780";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;




export async function getTopMovies():Promise<Movie[]> {

    const fetched = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`);

    if (!fetched.ok) {
      throw new Error(`Error in the petition: ${fetched.status}`);
    }

    const data:TmdbMovieResponse = await fetched.json();
    const top = data.results.slice(0,3);

    return top;

}

export function getTopsPoster(i:number, top:Movie[]):string {

    if (!top || !top[i] || !top[i].poster_path) {
    return "";
  }

    return BASE_URL + top[i].poster_path;
}

export async function findMovies(movieName:string):Promise<QueryResults[]> {
  try {
    const fetched = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(movieName)}`
    );

    if (!fetched.ok) {
      throw new Error(`Error in the petition: ${fetched.status}`);
    }

    const allMovieData = await fetched.json();

    return allMovieData.results;

  } catch (error) {

  if (error instanceof Error) {
    console.error("Problems during the launch phase:", error.message);
  } else {
    console.error("Problems during the launch phase:", error);
  }
  return [];

}
}

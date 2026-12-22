import type {QueryResults} from "../types"
import {BASE_URL} from "../services/tmdb"

interface FinalViewProps {
    finalMovieDetails: QueryResults | null; 
    onBack: () => void;
}

const PLACEHOLDER_POSTER ="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='450' viewBox='0 0 300 450'%3E%3Crect width='300' height='450' fill='%231e293b'/%3E%3Ctext x='50%25' y='50%25' fill='%2394a3b8' font-family='sans-serif' font-size='18' text-anchor='middle' dominant-baseline='middle'%3ENo poster%3C/text%3E%3C/svg%3E";



export function FinalView ({finalMovieDetails, onBack}:FinalViewProps) {

    const mv = finalMovieDetails;
    const originalLanguage = mv?.original_language ?? "N/A";
    const originalTitle = mv?.original_title ?? "N/A";
    const overview = mv?.overview ?? "N/A";
    const popularity = mv?.popularity ?? "N/A";
    const releaseDate = mv?.release_date ?? "N/A";
    const title = mv?.title ?? "N/A";
    const voteAverage = mv?.vote_average ?? "N/A";
    const voteCount = mv?.vote_count ?? "N/A";
  const posterSrc = mv?.poster_path
    ? BASE_URL + mv.poster_path
    : PLACEHOLDER_POSTER;

  return (
    <section
      aria-label="Movie details"
      className="w-full max-w-4xl mx-auto px-4 py-8 bg-slate-950"
    >
      {/* Botón para regresar a results */}
      <div className="mb-6 flex items-center">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900/90 border border-slate-800 px-4 py-2 text-sm font-medium text-slate-200 shadow-lg shadow-black/40 transition-colors hover:border-slate-600 hover:bg-slate-800 hover:text-white cursor-pointer"
        >
          <span aria-hidden="true">&larr;</span>
          Back to Results
        </button>
      </div>

      {/* Tarjeta principal de detalles */}
      <div className="overflow-hidden rounded-2xl bg-slate-900/90 border border-slate-800 shadow-lg shadow-black/40">
        <div className="flex flex-col md:flex-row gap-6 p-5 sm:p-8">
          {/* Póster */}
          <div className="w-full md:w-72 shrink-0">
            <div className="w-full aspect-[2/3] overflow-hidden rounded-xl bg-slate-950 border border-slate-800 shadow-md shadow-black/40">
              <img
                src={posterSrc}
                alt={title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = PLACEHOLDER_POSTER;
                }}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Información */}
          <div className="flex flex-1 flex-col justify-between gap-6">
            <div className="space-y-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-100">
                  {title}
                </h1>
                {originalTitle !== title && (
                  <p className="mt-1 text-sm text-slate-400">
                    Original title: {originalTitle}
                  </p>
                )}
              </div>

              {/* Etiquetas rápidas */}
              <div className="flex flex-wrap gap-2">
                <span className="rounded-lg bg-slate-800/80 border border-slate-700 px-3 py-1 text-xs font-medium uppercase tracking-wide text-slate-200">
                  {originalLanguage}
                </span>
                <span className="rounded-lg bg-slate-800/80 border border-slate-700 px-3 py-1 text-xs font-medium text-slate-200">
                  {releaseDate}
                </span>
                <span className="rounded-lg bg-amber-500/15 border border-amber-500/30 px-3 py-1 text-xs font-semibold text-amber-300">
                  ★ {typeof voteAverage === "number" ? voteAverage.toFixed(1) : voteAverage}
                </span>
              </div>

              {/* Sinopsis */}
              <div>
                <h2 className="mb-1.5 text-sm font-semibold uppercase tracking-wider text-slate-400">
                  Overview
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                  {overview}
                </p>
              </div>
            </div>

            {/* Estadísticas abajo */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-slate-800 pt-4">
              <div className="rounded-xl bg-slate-950/60 border border-slate-800/80 p-3">
                <span className="block text-xs text-slate-400">Popularity</span>
                <span className="mt-0.5 block text-sm sm:text-base font-semibold text-slate-100">
                  {typeof popularity === "number" ? popularity.toFixed(1) : popularity}
                </span>
              </div>

              <div className="rounded-xl bg-slate-950/60 border border-slate-800/80 p-3">
                <span className="block text-xs text-slate-400">Votes</span>
                <span className="mt-0.5 block text-sm sm:text-base font-semibold text-slate-100">
                  {voteCount}
                </span>
              </div>

              <div className="col-span-2 sm:col-span-1 rounded-xl bg-slate-950/60 border border-slate-800/80 p-3">
                <span className="block text-xs text-slate-400">Language</span>
                <span className="mt-0.5 block text-sm sm:text-base font-semibold uppercase text-slate-100">
                  {originalLanguage}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
import type {PageState, QueryResults} from "../types"
import {BASE_URL} from "../services/tmdb"

const PLACEHOLDER_POSTER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='450' viewBox='0 0 300 450'%3E%3Crect width='300' height='450' fill='%231e293b'/%3E%3Ctext x='50%25' y='50%25' fill='%2394a3b8' font-family='sans-serif' font-size='18' text-anchor='middle' dominant-baseline='middle'%3ENo poster%3C/text%3E%3C/svg%3E";

interface ResultsPageProps {
    searchResults: QueryResults[];
    onBack: () => void;
    setFinalMovieDetails: (movie: QueryResults | null) => void;
    setPageState: (state:PageState) => void;
}

export function ResultsPage({searchResults, onBack, setFinalMovieDetails, setPageState}:ResultsPageProps) {

    return (
    <section
      aria-label="Search results"
      className="w-full max-w-4xl mx-auto px-4 py-8 bg-slate-950"
    >

    <div className="mb-6 flex items-center">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900/90 border border-slate-800 px-4 py-2 text-sm font-medium text-slate-200 shadow-lg shadow-black/40 transition-colors hover:border-slate-600 hover:bg-slate-800 hover:text-white cursor-pointer"
        >
          <span aria-hidden="true">&larr;</span>
          Back to Home
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:gap-6">
        {searchResults.map((item) => {
          return (
            <div
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl bg-slate-900/90 border border-slate-800 shadow-lg shadow-black/40 transition duration-200 hover:border-slate-600 hover:-translate-y-0.5"
              onClick={() => {
                setFinalMovieDetails(item);
                setPageState("finalView");
              }}
            >
              <div className="w-full aspect-[2/3] overflow-hidden bg-slate-950">
                <img
                  src={
                    item.poster_path
                      ? BASE_URL + item.poster_path
                      : PLACEHOLDER_POSTER
                  }
                  alt={item.original_title}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = PLACEHOLDER_POSTER;
                  }}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-3 sm:p-4">
                <span className="block truncate text-sm sm:text-base font-medium text-slate-100">
                  {item.original_title}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
    )
}
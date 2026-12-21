export function HomePage() {
  const topMovies = [
    { rank: 1, title: "Top Movie 1" },
    { rank: 2, title: "Top Movie 2" },
    { rank: 3, title: "Top Movie 3" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between px-4 py-8 sm:px-8">
      <div className="w-full max-w-5xl mx-auto flex flex-col gap-12">
        {/* Encabezado */}
        <header className="text-center space-y-2 pt-2">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-400">
            TMDB Explorer
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-amber-300 bg-clip-text text-transparent">
            The Searcher
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-md mx-auto">
            Find movies fast and check out what is trending right now.
          </p>
        </header>

        {/* Barra de búsqueda */}
        <section aria-label="Movie search" className="w-full max-w-2xl mx-auto">
          <div className="group relative flex items-center rounded-2xl bg-slate-900/90 border border-slate-800 shadow-lg shadow-black/40 transition-all duration-200 focus-within:border-amber-400/70 focus-within:ring-2 focus-within:ring-amber-400/20">
            <input
              type="search"
              placeholder="Enter the movie name"
              aria-label="Enter the movie name"
              className="w-full bg-transparent pl-5 pr-12 py-4 text-base text-slate-100 placeholder-slate-500 focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
            />
            <button
              type="button"
              aria-label="Clear search"
              className="mr-2 flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 text-xl leading-none transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
            >
              &times;
            </button>
          </div>
        </section>

        {/* Sección TOP POPULAR */}
        <section aria-label="Top popular movies" className="space-y-6 pb-4">
          <div className="flex items-end justify-between border-b border-slate-800/80 pb-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Trending
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-wide text-white leading-tight">
                TOP POPULAR !!!
              </h2>
            </div>
            <span className="text-xs font-medium text-slate-400">
              Top 3 Picks
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {topMovies.map((item) => (
              <article
                key={item.rank}
                className="group relative overflow-hidden rounded-2xl bg-slate-900 border border-slate-800/90 aspect-[2/3] shadow-xl shadow-black/40 transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-400/50"
              >
                {/* Placeholder visual hasta conectar el poster real de TMDB */}
                <div className="h-full w-full bg-gradient-to-t from-slate-950 via-slate-900/70 to-slate-800/40 flex items-center justify-center">
                  <span className="text-xs uppercase tracking-widest text-slate-500 group-hover:text-slate-300 transition-colors">
                    {item.title}
                  </span>
                </div>

                {/* Si ya tienes URL de imagen, reemplaza el bloque de arriba por:
                <img
                  src=""
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                */}

                {/* Número del ranking */}
                <span className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950/90 border border-amber-400/40 text-xl font-black text-amber-400 shadow-md">
                  {item.rank}
                </span>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
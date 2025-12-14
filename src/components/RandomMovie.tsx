import { useEffect, useState } from "react"
import { searchRandomMovie } from "../services/randomMovie"

export function RandomMovie({refreshKey}) {

    const [movies, setMovies] = useState([])

    useEffect(() => {
        searchRandomMovie({ setMovies });
    }, [refreshKey]);

    return (
        <main className="w-full">
      {movies.map(movie => (
        <section
          key={movie.id}
          className="relative w-full h-[80vh] flex items-end bg-black"
        >
          {/* Imagen de fondo */}
          <img
            src={`https://image.tmdb.org/t/p/original${movie.poster}`}
            alt={movie.title}
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "/sin_imagen.png";
            }}
            className="absolute inset-0 w-full h-full object-cover object-[50%_10%] opacity-60"
          />

          <div className="absolute inset-0 bg-linear-to-t from-black via-black/60 to-transparent" />

          
          <div className="relative z-10 max-w-4xl px-6 pb-8 text-white mx-auto">
            <div>
                <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
              {movie.title}
            </h1>

            <p className="text-sm text-gray-300 mb-4 font-bold opacity-75">
              {movie.date}
            </p>

            <p className="text-gray-200 opacity-75 text-xl md:text-3xl font-bold mb-6 line-clamp-4 mx-auto">
              {movie.description}
            </p>

            <div className="flex gap-4 justify-center">
              <a
                href={`https://www.justwatch.com/ar/buscar?q=${encodeURIComponent(
                  movie.title
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="
              px-6 sm:px-8
              py-2 sm:py-3
              text-sm sm:text-base
              bg-red-600
              hover:bg-red-700
              rounded-full
              font-bold
              transition
            "
              >
                Donde la veo
              </a>
            </div>
            </div>
          </div>
        </section>
      ))}
    </main>
    )
}
import { useEffect, useState } from "react";
import { popularMovies } from "../services/popularMovies"

export function PopularMovies(){

    const [popMovies, setPopMovies] = useState<any>(null);

    useEffect(()=>{
        popularMovies({setPopMovies})
},[])

    return(
        <main>
          <ul className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8'>
            {popMovies && popMovies.map(movie => (
              <li key={movie.id} className='flex flex-col items-center '>
                <h3 className='text-2xl font-bold h-16 flex justify-center text-center items-start'>{movie.title}</h3>
                <p className='mb-8'>{movie.date}</p>
                <div className="relative group overflow-hidden rounded-lg transition-all duration-300 hover:scale-110">
                  <img
                    src={`https://image.tmdb.org/t/p/w500/${movie.poster}`}
                    alt={movie.title}
                    onError={(e) => {
  const img = e.currentTarget as HTMLImageElement
  img.onerror = null
  img.src = '/sin_imagen.png'
}}
                    className="transition-all duration-300 group-hover:scale-110 group-hover:opacity-50 h-[450px] w-[320px]"
                  />


                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={`https://www.justwatch.com/ar/buscar?q=${encodeURIComponent(movie.title)}`}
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
              </li>
            ))}
          </ul>
        </main>
    )
}
export function Movies({movies}){
    return(
        <main>
          <ul className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-4'>
            {movies && movies.map(movie => (
              <li key={movie.id} className='flex flex-col items-center '>
                <h3 className='text-2xl font-bold h-16 flex items-start justify-center text-center'>{movie.title}</h3>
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


                  <div className="absolute inset-0 flex items-end mb-2 opacity-75 md:items-center md:mb-0 md:opacity-0 md:hover:opacity-100 justify-center transition-opacity duration-300">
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
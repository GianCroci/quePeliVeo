import { TMDBError } from "@lorenzopant/tmdb";

const API_KEY = import.meta.env.VITE_API_KEY;



export async function searchCategoryMovies({idCategoria, setMovies}){
    try {
          const moviesResponse = await fetch(`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${idCategoria}`)
          const data = await moviesResponse.json()
          const movies = data.results
          const mappedMovies = movies?.map(movie => ({
            id: movie.id,
            title: movie.title,
            genre: movie.genre_ids,
            date: movie.release_date,
            poster: movie.poster_path,
            popularity: movie.vote_average
          }))
          const moviesSorted = [...mappedMovies].sort((a, b) => b.popularity - a.popularity)
          setMovies(moviesSorted)
        } catch (error) {
          if (error instanceof TMDBError) {
            console.error('TMDB Error:', error.message);
            console.error('HTTP Status:', error.http_status_code);
            console.error('TMDB Status Code:', error.tmdb_status_code);
          } else {
            console.error('Unknown error:', error);
          }
        }
}
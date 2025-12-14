import { TMDBError } from "@lorenzopant/tmdb";
import { genres } from '../mocks/genres'

const API_KEY = import.meta.env.VITE_API_KEY;

export async function searchRandomMovie({setMovies}){

    const randomGenredId = genres[Math.floor(Math.random() * genres.length)].id

    try {
          const moviesResponse = await fetch(`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${randomGenredId}&language=es-ES`)
          const data = await moviesResponse.json()
          const movies = data.results
          const mappedMovies = movies?.map(movie => ({
            id: movie.id,
            title: movie.title,
            genre: movie.genre_ids,
            date: movie.release_date,
            poster: movie.poster_path,
            popularity: movie.vote_average,
            description: movie.overview
          }))
          const randomMovie = mappedMovies[Math.floor(Math.random() * mappedMovies.length)]
          setMovies([randomMovie])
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
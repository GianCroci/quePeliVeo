import { TMDB, TMDBError } from "@lorenzopant/tmdb";

const API_TOKEN = import.meta.env.VITE_API_TOKEN;

const tmdb = new TMDB(API_TOKEN);

export async function popularMovies({setPopMovies}) {
    try {
      const moviesResponse = await tmdb.movie_lists.popular();
      const movies = moviesResponse.results
      const mappedMovies = movies?.map(movie => ({
        id: movie.id,
        title: movie.title,
        genre: movie.genre_ids,
        date: movie.release_date,
        poster: movie.poster_path,
        popularity: movie.vote_average
      }))
      const moviesSorted = [...mappedMovies].sort((a, b) => b.popularity - a.popularity)
      setPopMovies(moviesSorted);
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
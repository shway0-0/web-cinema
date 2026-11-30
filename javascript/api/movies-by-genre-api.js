import { tmdbRequest } from "./tmdb.js";

export async function getMoviesByGenre(genreId) {
    return tmdbRequest('/discover/movie', { with_genres: genreId, language: 'ru-RU' })
}

import { tmdbRequest } from "./tmdb.js";

export async function searchMovies(query) {
    return tmdbRequest('/search/movie', { query, language: 'ru-RU' })
}

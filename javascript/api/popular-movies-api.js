import { tmdbRequest } from "./tmdb.js";

export async function getPopularMovies() {
    return tmdbRequest('/movie/popular')
}

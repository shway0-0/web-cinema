import { tmdbRequest } from "./tmdb.js";

export async function getMovies() {
    return tmdbRequest('/movie/popular')
}

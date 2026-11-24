import { getMovies } from "./api/movies-api.js";
import { createCard } from "./ui/render-movies.js";
import { initMovieEvents } from "./ui/movie-events.js";
import { searchFilm } from "./search.js";

const data = await getMovies()

createCard(data.results)

initMovieEvents((filmId) => {
    window.location.href = `movie.html?id=${encodeURIComponent(filmId)}`;
})

searchFilm()
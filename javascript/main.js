import { initMovieEvents } from "./ui/movie-events.js";
import { searchFilm } from "./search.js";

initMovieEvents((filmId) => {
    window.location.href = `movie.html?id=${encodeURIComponent(filmId)}`;
})

searchFilm()

// import { initMovieEvents } from "./ui/movie-events.js";
import { getFilmData } from "./api/movie-details-api.js";
import { renderMovieDetails } from "./ui/render-movie-details.js";

const params = new URLSearchParams(window.location.search);
const filmId = params.get('id');

console.log(filmId)

const filmData = await getFilmData(filmId)
renderMovieDetails(filmData)
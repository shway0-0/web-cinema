import { getFilmData } from "./api/movie-details-api.js";
import { renderMovieDetails } from "./ui/render-movie-details.js";

const params = new URLSearchParams(window.location.search);
const filmId = params.get('id');

const filmData = await getFilmData(filmId)
renderMovieDetails(filmData)

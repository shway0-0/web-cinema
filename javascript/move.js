import { getFilmData } from "./api/movie-details-api.js";
import { renderMovieDetails } from "./ui/render-movie-details.js";

const params = new URLSearchParams(window.location.search);
const filmId = params.get('id');

function showMessage(text) {
    const message = document.createElement('p')
    message.textContent = text
    document.getElementById('container').append(message)
}

if (/^[1-9]\d*$/.test(filmId)) {
    try {
        const filmData = await getFilmData(filmId)
        renderMovieDetails(filmData)
    } catch {
        showMessage('Не удалось загрузить фильм. Попробуйте ещё раз.')
    }
} else {
    showMessage('Некорректная ссылка на фильм.')
}

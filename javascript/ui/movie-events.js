export function initMovieEvents(onMovieSelect){
    const filmContainer = document.getElementById('container')

    filmContainer.addEventListener('click', event => {
        const button = event.target.closest('.film-card__button'); // начиная с img ищет кнопку по которой кликнули

        if (!button || !filmContainer.contains(button)) {
            return;
        }

        if (event.target.tagName !== "IMG") {
            return;
        }
        onMovieSelect(button.dataset.filmId)
    })
}
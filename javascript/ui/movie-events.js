export function initMovieEvents(onMovieSelect){
    const filmContainer = document.getElementById('container')

    filmContainer.addEventListener('click', event => {
        const button = event.target.closest('.film-card__button'); // ищет карточку, внутри которой был клик

        if (!button || !filmContainer.contains(button)) {
            return;
        }

        onMovieSelect(button.dataset.filmId)
    })
}

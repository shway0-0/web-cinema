export function getRandomFilms(filmCards) {
    // перемешивание Фишера–Йетса: равномерно случайный порядок
    const shuffledFilms = [...filmCards]
    for (let i = shuffledFilms.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledFilms[i], shuffledFilms[j]] = [shuffledFilms[j], shuffledFilms[i]]
    }

    return shuffledFilms.slice(0, 8)
}

export function createCard(filmCards){
    const container = document.getElementById('container')
    const fragment = document.createDocumentFragment()

    for (const film of filmCards){
        const buttonCard = document.createElement('button')
        buttonCard.classList.add('film-card__button')
        buttonCard.dataset.filmId = film.id

        if (film.poster_path) {
            const card = document.createElement('img')
            card.src = `https://image.tmdb.org/t/p/w500${film.poster_path}`
            card.alt = film.title
            card.classList.add('film-card__poster')
            buttonCard.appendChild(card)
        } else {
            buttonCard.textContent = film.title
        }

        fragment.appendChild(buttonCard)
    }

    container.replaceChildren(fragment)
}

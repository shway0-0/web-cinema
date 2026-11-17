export function createCard(filmCards){
    const container = document.getElementById('container')

    // перемешивание Фишера–Йетса: равномерно случайный порядок
    const shuffledFilms = [...filmCards]
    for (let i = shuffledFilms.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledFilms[i], shuffledFilms[j]] = [shuffledFilms[j], shuffledFilms[i]]
    }

    const fragment = document.createDocumentFragment()

    for (const film of shuffledFilms.slice(0, 8)){
        const buttonCard = document.createElement('button')
        buttonCard.classList.add('film-card__button')
        buttonCard.dataset.filmId = film.id

        const card = document.createElement('img')
        card.src = `https://image.tmdb.org/t/p/w500${film.poster_path}`
        card.alt = film.title
        card.classList.add('film-card__poster')

        buttonCard.appendChild(card)
        fragment.appendChild(buttonCard)
    }

    container.appendChild(fragment)
}

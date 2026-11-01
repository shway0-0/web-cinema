export function createCard(filmCards){
    const container = document.getElementById('container')

    const sortFilms = filmCards.toSorted(() => Math.random() - Math.random()).slice(0, 8);
    for (const value of sortFilms){
        const buttonCard = document.createElement('button')
        buttonCard.classList.add('film-card__button')
        buttonCard.setAttribute('data-film-id', `${value.id}`)

        const card = document.createElement('img')
        card.src = `https://image.tmdb.org/t/p/w500${value.poster_path}`
        card.classList.add('film-card__poster')

        buttonCard.appendChild(card)
        container.appendChild(buttonCard);
    }
}
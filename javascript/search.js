import { getPopularMovies } from "./api/popular-movies-api.js";
import { searchMovies } from "./api/search-movies-api.js";
import { getMoviesByGenre } from "./api/movies-by-genre-api.js";
import { createCard, getRandomFilms } from "./ui/render-movies.js";

export function searchFilm() {
    const searchForm = document.getElementById('search-form')
    const searchInput = document.getElementById('search-input')
    const genreButtons = document.querySelectorAll('[data-genre-id]')
    const container = document.getElementById('container')
    let activeRequest

    async function showMovies(request, popular = false) {
        activeRequest = request

        try {
            const data = await request
            if (request !== activeRequest) {
                return
            }

            if (!data.results.length) {
                container.textContent = 'Фильмы не найдены.'
                return
            }

            createCard(popular ? getRandomFilms(data.results) : data.results)
        } catch {
            if (request === activeRequest) {
                container.textContent = 'Не удалось загрузить фильмы. Попробуйте ещё раз.'
            }
        }
    }

    function showPopularMovies() {
        return showMovies(getPopularMovies(), true)
    }

    searchForm.addEventListener('submit', event => {
        event.preventDefault()
        const query = searchInput.value.trim()
        if (query) {
            showMovies(searchMovies(query))
        } else {
            showPopularMovies()
        }
    })

    for (const button of genreButtons) {
        button.addEventListener('click', () => {
            searchInput.value = ''
            showMovies(getMoviesByGenre(button.dataset.genreId))
        })
    }

    showPopularMovies()
}

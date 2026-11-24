import { getMovies } from "./api/movies-api.js"


export function searchFilm() {
    const searchFormId = document.getElementById('search-form')
    const searchInputId = document.getElementById('search-input')

    searchFormId.addEventListener('submit', async (event) => {
        event.preventDefault()
        
        const searchData = await getMovies()
    })
}
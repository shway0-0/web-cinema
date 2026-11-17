import { API_KEY } from "../config.js";

const url = 'https://api.themoviedb.org/3/movie/popular'

export async function getMovies() {
    const response = await fetch(url, {
        headers: {
            'Authorization': `Bearer ${API_KEY}`
        }
    })

    if (!response.ok){
        throw new Error(`ошибка данных от API: ${response.status}`)
    }

    return response.json()
}

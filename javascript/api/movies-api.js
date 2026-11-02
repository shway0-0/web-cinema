import { API_KEY } from "../config.js";

export const url = 'https://api.themoviedb.org/3/movie/popular'

export async function getMovies() {
    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`
      }
    })

    if (response.ok){
        const data = await response.json()
        return data
    } else {
        throw new Error("ошибка данных от API")
    }
}
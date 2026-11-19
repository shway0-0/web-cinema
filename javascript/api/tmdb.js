import { API_KEY } from "../config.js";

const BASE_URL = 'https://api.themoviedb.org/3'

export async function tmdbRequest(path, params = {}) {
    // склейка строкой, а не new URL(path, BASE_URL): иначе потеряется "/3" из базового адреса
    const url = new URL(BASE_URL + path)

    for (const [key, value] of Object.entries(params)) {
        url.searchParams.set(key, value)
    }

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

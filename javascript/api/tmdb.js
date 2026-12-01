import { API_ORIGIN } from './origin.js'

export async function tmdbRequest(path, params = {}) {
    const url = new URL('/api' + path, API_ORIGIN)

    for (const [key, value] of Object.entries(params)) {
        url.searchParams.set(key, value)
    }

    const response = await fetch(url)

    if (!response.ok){
        throw new Error(`ошибка данных от API: ${response.status}`)
    }

    return response.json()
}

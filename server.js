import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
import { publicFiles } from './public-files.js'

const API_TOKEN = process.env.TMDB_READ_TOKEN?.trim()
const PORT = Number(process.env.PORT ?? 3000)
const PAGES_ORIGIN = 'https://shway0-0.github.io'

if (!API_TOKEN) {
    throw new Error('Для запуска укажите TMDB_READ_TOKEN.')
}

const contentTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.map': 'application/json',
    '.js': 'text/javascript'
}

function sendError(response, status, message) {
    response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
    response.end(JSON.stringify({ message }))
}

async function sendMovies(url, response) {
    const path = url.pathname.slice('/api'.length)
    const movieUrl = new URL('https://api.themoviedb.org/3' + path)

    if (path === '/search/movie') {
        const query = url.searchParams.get('query')?.trim()
        if (!query) {
            return sendError(response, 400, 'Укажите название фильма.')
        }
        movieUrl.searchParams.set('query', query)
        movieUrl.searchParams.set('language', 'ru-RU')
    } else if (path === '/discover/movie') {
        const genreId = url.searchParams.get('with_genres')
        if (!/^[1-9]\d*$/.test(genreId)) {
            return sendError(response, 400, 'Укажите жанр фильма.')
        }
        movieUrl.searchParams.set('with_genres', genreId)
        movieUrl.searchParams.set('language', 'ru-RU')
    } else if (/^\/movie\/[1-9]\d*$/.test(path)) {
        movieUrl.searchParams.set('append_to_response', 'credits,videos,images')
        movieUrl.searchParams.set('language', 'ru-RU')
        movieUrl.searchParams.set('include_video_language', 'ru,en')
    } else if (path !== '/movie/popular') {
        return sendError(response, 404, 'Страница не найдена.')
    }

    const timeout = AbortSignal.timeout(10000)
    try {
        const result = await fetch(movieUrl, {
            headers: { Authorization: `Bearer ${API_TOKEN}` },
            redirect: 'error',
            signal: timeout
        })

        if (!result.ok) {
            await result.body?.cancel()
            const status = [404, 429].includes(result.status) ? result.status : 502
            return sendError(response, status, 'Не удалось загрузить данные TMDB.')
        }

        const data = await result.json()
        response.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' })
        response.end(JSON.stringify(data))
    } catch {
        const status = timeout.aborted ? 504 : 502
        sendError(response, status, 'Не удалось загрузить данные TMDB.')
    }
}

const server = createServer(async (request, response) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
        response.setHeader('Allow', 'GET, HEAD')
        return sendError(response, 405, 'Метод не поддерживается.')
    }

    const url = URL.parse(request.url, 'http://localhost')
    if (!url) {
        return sendError(response, 400, 'Некорректный адрес.')
    }
    if (url.pathname.startsWith('/api/')) {
        response.setHeader('Vary', 'Origin')
        if (request.headers.origin === PAGES_ORIGIN) {
            response.setHeader('Access-Control-Allow-Origin', PAGES_ORIGIN)
        }
        return sendMovies(url, response)
    }

    const path = url.pathname === '/' ? '/index.html' : url.pathname
    if (!publicFiles.has(path)) {
        return sendError(response, 404, 'Страница не найдена.')
    }

    try {
        const file = await readFile(new URL('.' + path, import.meta.url))
        const type = contentTypes[extname(path)]
        response.writeHead(200, { 'Content-Type': type + '; charset=utf-8' })
        response.end(file)
    } catch {
        sendError(response, 500, 'Не удалось загрузить файл.')
    }
})

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Сайт запущен на http://localhost:${server.address().port}`)
})

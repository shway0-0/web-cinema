globalThis.fetch = async (input, options) => {
    const url = new URL(input)
    const headers = new Headers(options.headers)

    if (url.origin !== 'https://api.themoviedb.org' || headers.get('authorization') !== 'Bearer test-token') {
        throw new Error('Неверный адрес или токен TMDB')
    }

    if (url.pathname === '/3/movie/404') {
        return Response.json({ message: 'Фильм не найден' }, { status: 404 })
    }

    if (url.pathname === '/3/movie/503') {
        throw new Error('Нет соединения с TMDB')
    }

    return Response.json({
        path: url.pathname,
        params: Object.fromEntries(url.searchParams)
    })
}

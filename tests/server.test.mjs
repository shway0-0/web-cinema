import assert from 'node:assert/strict'
import { spawn, spawnSync } from 'node:child_process'
import { once } from 'node:events'
import { after, before, test } from 'node:test'

const root = new URL('../', import.meta.url)
let server
let address

before(async () => {
    server = spawn(process.execPath, ['--import', './tests/fixtures/tmdb.mjs', 'server.js'], {
        cwd: root,
        env: { ...process.env, PORT: '0', TMDB_READ_TOKEN: 'test-token' }
    })

    const timeout = setTimeout(() => server.kill(), 5000)
    let output = ''

    try {
        for await (const chunk of server.stdout) {
            output += chunk
            const port = output.match(/http:\/\/localhost:(\d+)/)
            if (port) {
                address = 'http://127.0.0.1:' + port[1]
                break
            }
        }
    } finally {
        clearTimeout(timeout)
    }

    assert.ok(address, 'Сервер должен вывести адрес после запуска')
})

after(async () => {
    if (server.exitCode === null && server.signalCode === null) {
        const stopped = once(server, 'exit')
        server.kill()
        await stopped
    }
})

test('Для запуска нужен токен TMDB', () => {
    const result = spawnSync(process.execPath, ['server.js'], {
        cwd: root,
        env: { ...process.env, PORT: '0', TMDB_READ_TOKEN: '' },
        timeout: 5000
    })

    assert.ifError(result.error)
    assert.notEqual(result.status, 0)
})

test('Обе страницы и их ресурсы доступны', async () => {
    for (const path of ['/', '/movie.html?id=7', '/css/main.css', '/javascript/theme.js', '/javascript/api/tmdb.js']) {
        const response = await fetch(address + path)
        assert.equal(response.status, 200, path)
        assert.doesNotMatch(await response.text(), /test-token/)
    }
})

test('Служебные файлы недоступны', async () => {
    for (const path of ['/javascript/config.js', '/.env', '/.git/config', '/server.js']) {
        const response = await fetch(address + path)
        assert.equal(response.status, 404, path)
    }
})

test('Браузер может читать ответы API с сайта на GitHub Pages', async () => {
    const origin = 'https://shway0-0.github.io'
    for (const [path, status] of [['/movie/popular', 200], ['/movie/404', 404]]) {
        const response = await fetch(address + '/api' + path, { headers: { Origin: origin } })
        assert.equal(response.status, status)
        assert.equal(response.headers.get('Access-Control-Allow-Origin'), origin)
        assert.equal(response.headers.get('Vary'), 'Origin')
    }

    const response = await fetch(address + '/api/movie/popular', {
        headers: { Origin: 'https://another-user.github.io' }
    })
    assert.equal(response.headers.get('Access-Control-Allow-Origin'), null)
})

test('Каталог, поиск, жанры и карточка используют нужные маршруты TMDB', async () => {
    const routes = [
        ['/movie/popular', {}],
        ['/search/movie?query=Луна%20%26%20Марс', { query: 'Луна & Марс', language: 'ru-RU' }],
        ['/discover/movie?with_genres=18', { with_genres: '18', language: 'ru-RU' }],
        ['/movie/7', { language: 'ru-RU', include_video_language: 'ru,en', append_to_response: 'credits,videos,images' }]
    ]

    for (const [path, params] of routes) {
        const response = await fetch(address + '/api' + path)
        assert.equal(response.status, 200, path)
        assert.deepEqual(await response.json(), { path: '/3' + path.split('?')[0], params })
    }
})

test('Ошибки запросов и сбои TMDB возвращают ожидаемый статус', async () => {
    for (const [path, status] of [
        ['/search/movie', 400], ['/discover/movie?with_genres=no', 400],
        ['/movie/404', 404], ['/movie/503', 502], ['/account', 404]
    ]) {
        const response = await fetch(address + '/api' + path)
        assert.equal(response.status, status, path)
    }

    const response = await fetch(address + '/api/movie/popular', { method: 'POST' })
    assert.equal(response.status, 405)
})

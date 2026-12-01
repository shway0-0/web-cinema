import { copyFile, mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { publicFiles } from '../public-files.js'

const api = URL.parse(process.env.API_ORIGIN)
if (!api || api.protocol !== 'https:' || api.href !== api.origin + '/') {
    throw new Error('Укажите в API_ORIGIN адрес сервера HTTPS без пути, параметров и пароля.')
}

const output = process.argv[2]
await mkdir(output)

for (const path of publicFiles) {
    const file = join(output, path)
    await mkdir(dirname(file), { recursive: true })

    if (path === '/javascript/api/origin.js') {
        await writeFile(file, `export const API_ORIGIN = ${JSON.stringify(api.origin)}\n`)
    } else {
        await copyFile(new URL('..' + path, import.meta.url), file)
    }
}

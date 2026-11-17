const IMAGE_URL = 'https://image.tmdb.org/t/p'

function createElement(tag, className, text) {
    const element = document.createElement(tag)
    if (className) {
        element.className = className
    }
    if (text !== undefined) {
        element.textContent = text
    }
    return element
}

function createImage(path, size, alt, className) {
    const image = createElement('img', className)
    image.alt = alt
    image.loading = 'lazy'
    if (path) {
        image.src = `${IMAGE_URL}/${size}${path}`
    }
    return image
}

function formatRuntime(minutes) {
    if (!minutes) {
        return '—'
    }
    const hours = Math.floor(minutes / 60)
    const rest = minutes % 60
    return hours ? `${hours} ч ${rest} мин` : `${rest} мин`
}

function formatDate(date) {
    if (!date) {
        return '—'
    }
    return new Date(date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
}

function findTrailer(videos = []) {
    const youtube = videos.filter(video => video.site === 'YouTube')
    return youtube.find(video => video.type === 'Trailer')
        ?? youtube.find(video => video.type === 'Teaser')
        ?? youtube[0]
}

function createInfoRow(label, value) {
    const row = createElement('div', 'preview__info-row')
    row.append(
        createElement('dt', 'preview__info-label', label),
        createElement('dd', 'preview__info-value', value)
    )
    return row
}

function createPerson(person, role) {
    const card = createElement('li', 'preview__person')
    card.append(
        createImage(person.profile_path, 'w185', person.name, 'preview__person-photo'),
        createElement('span', 'preview__person-name', person.name),
        createElement('span', 'preview__person-role', role)
    )
    return card
}

function createTrailerDialog(trailer) {
    const dialog = createElement('dialog', 'preview__dialog')
    const closeButton = createElement('button', 'preview__dialog-close', '✕')
    closeButton.type = 'button'
    closeButton.ariaLabel = 'Закрыть трейлер'

    const frame = createElement('iframe', 'preview__dialog-frame')
    frame.title = trailer.name
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'
    frame.allowFullscreen = true

    dialog.append(closeButton, frame)

    // src ставится при открытии и сбрасывается при закрытии, чтобы видео не играло в фоне
    dialog.addEventListener('close', () => {
        frame.src = ''
    })
    closeButton.addEventListener('click', () => dialog.close())
    dialog.addEventListener('click', event => {
        if (event.target === dialog) {
            dialog.close()
        }
    })

    return {
        dialog,
        open() {
            frame.src = `https://www.youtube.com/embed/${encodeURIComponent(trailer.key)}?autoplay=1`
            dialog.showModal()
        }
    }
}

export function renderMovieDetails(filmData){
    const container = document.getElementById('container')
    document.title = filmData.title

    const poster = createImage(filmData.poster_path, 'w500', filmData.title, 'preview__poster')
    poster.loading = 'eager'

    const info = createElement('div', 'preview__info')
    const title = createElement('h1', 'preview__title', filmData.title)

    const details = createElement('dl', 'preview__details')
    details.append(
        createInfoRow('Рейтинг', filmData.vote_average ? `★ ${filmData.vote_average.toFixed(1)}` : '—'),
        createInfoRow('Дата выхода', formatDate(filmData.release_date)),
        createInfoRow('Длительность', formatRuntime(filmData.runtime)),
        createInfoRow('Жанры', filmData.genres?.map(genre => genre.name).join(', ') || '—'),
        createInfoRow('Режиссёр', filmData.director?.name ?? '—')
    )

    const overview = createElement('p', 'preview__overview', filmData.overview || 'Описание отсутствует.')

    info.append(title, details, overview)

    const trailer = findTrailer(filmData.trailer)
    if (trailer) {
        const { dialog, open } = createTrailerDialog(trailer)
        const trailerButton = createElement('button', 'preview__button', '▶ Смотреть трейлер')
        trailerButton.type = 'button'
        trailerButton.addEventListener('click', open)
        info.append(trailerButton)
        container.append(dialog)
    }

    const main = createElement('div', 'preview__main')
    main.append(poster, info)

    const crew = createElement('div', 'preview__crew')
    const people = []
    if (filmData.director) {
        people.push(createPerson(filmData.director, 'Режиссёр'))
    }
    for (const actor of filmData.actors ?? []) {
        people.push(createPerson(actor, actor.character))
    }

    if (people.length) {
        const list = createElement('ul', 'preview__people')
        list.append(...people)
        crew.append(createElement('h2', 'preview__subtitle', 'В ролях и режиссёр'), list)
    }

    container.append(main, crew)
}

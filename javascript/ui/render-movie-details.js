export function renderMovieDetails(filmData){
    const poster = document.createElement('img')
    poster.src = `https://image.tmdb.org/t/p/w500${filmData.poster_path}`
    poster.alt = filmData.title

    const container = document.getElementById('container')

    container.appendChild(poster)
}

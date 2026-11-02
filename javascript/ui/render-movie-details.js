export function renderMovieDetails(filmData){
    const poster_path = document.createElement('img')
    poster_path.src = `https://image.tmdb.org/t/p/w500${filmData.poster_path}`


    const container = document.getElementById('container')

    container.appendChild(poster_path)
}
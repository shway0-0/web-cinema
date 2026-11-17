import { API_KEY } from "../config.js";

export async function getFilmData(filmId){
    const url = `https://api.themoviedb.org/3/movie/${encodeURIComponent(filmId)}?append_to_response=credits,videos,images&language=ru-RU&include_video_language=ru,en`

    const response = await fetch(url, {
        headers: {
            'Authorization': `Bearer ${API_KEY}`
        }
    })

    if (!response.ok){
        throw new Error(`ошибка данных от API: ${response.status}`)
    }

    const film = await response.json()

    return {
        id: filmId,
        title: film.title,
        poster_path: film.poster_path,
        overview: film.overview,
        release_date: film.release_date,
        vote_average: film.vote_average,
        genres: film.genres,
        runtime: film.runtime,
        actors: film.credits.cast.slice(0, 10),
        director: film.credits.crew.find(creator => creator.job === "Director"),
        trailer: film.videos.results
    }
}

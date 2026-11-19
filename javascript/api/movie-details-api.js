import { tmdbRequest } from "./tmdb.js";

export async function getFilmData(filmId){
    const film = await tmdbRequest(`/movie/${encodeURIComponent(filmId)}`, {
        append_to_response: 'credits,videos,images',
        language: 'ru-RU',
        include_video_language: 'ru,en'
    })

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

import { API_KEY } from "../config.js";



export async function getFilmData(filmId){
    const url = `https://api.themoviedb.org/3/movie/${filmId}?append_to_response=credits,videos,images&language=ru-RU`

    const filmData = await fetch(url, {
        headers: {
            'Authorization': `Bearer ${API_KEY}`
        }
    })

    if (filmData.ok){
        const filmDataJS = await filmData.json()
        
        const filmUseInfo = {
            id: filmId,
            title: filmDataJS.original_title,
            poster_path: filmDataJS.poster_path,
            overview: filmDataJS.overview,
            release_date: filmDataJS.release_date,
            vote_average: filmDataJS.vote_average,
            genres: filmDataJS.genres,
            runtime: filmDataJS.runtime,
            actors: filmDataJS.credits.cast.slice(0, 10),
            director: filmDataJS.credits.crew.find(creator => creator.job === "Director"),
            trailer: filmDataJS.videos.results
        }
        console.log(filmUseInfo)
        return filmUseInfo

    } else {
        throw new Error("ошибка данных от API")
    }

}
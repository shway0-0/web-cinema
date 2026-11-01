import { getMovies } from "./api/movies-api.js";
import { createCard } from "./ui/render-movies.js";

const data = await getMovies()
console.log(data)
createCard(data.results)
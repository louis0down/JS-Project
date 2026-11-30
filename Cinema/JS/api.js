import { API_KEY } from "./config.js";

const BASE_URL = "https://www.omdbapi.com/";

export async function searchMovies(title, page = 1) {
  const url = `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(title)}&page=${page}`;

  const response = await fetch(url);
  const data = await response.json();

  if (data.Response === "False") {
    return { movies: [], totalResults: 0 };
  }

  return {
    movies: data.Search,
    totalResults: Number(data.totalResults)
  };
}

export async function getMovieDetails(id) {
  const url = `${BASE_URL}?apikey=${API_KEY}&i=${encodeURIComponent(id)}`;

  const response = await fetch(url);
  const data = await response.json();

  if (data.Response === "False") {
    throw new Error("Film introuvable");
  }

  return data;
}
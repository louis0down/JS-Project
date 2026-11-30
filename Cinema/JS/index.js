import { searchMovies } from "./api.js";

const movieList = document.querySelector("#movie-list");
const loadMoreButton = document.querySelector("#load-more");

const trendingTitles = [
  "Inception",
  "Interstellar",
  "The Matrix",
  "Dune",
  "Oppenheimer",
  "Spider-Man: No Way Home"
];

let currentIndex = 0;
const MOVIES_PER_PAGE = 3;

function createMovieCard(movie) {
  const listItem = document.createElement("li");
  listItem.className = "movie-card";

  const poster = document.createElement("img");
  poster.src = movie.Poster !== "N/A" ? movie.Poster : "";
  poster.alt = `Affiche du film ${movie.Title}`;

  const title = document.createElement("h3");
  title.textContent = movie.Title;

  const link = document.createElement("a");
  link.href = `movie.html?id=${movie.imdbID}`;
  link.textContent = "En savoir plus";
  link.setAttribute("aria-label", `Voir les détails du film ${movie.Title}`);

  listItem.append(poster, title, link);
  return listItem;
}

async function loadMoreMovies() {
  const titles = trendingTitles.slice(
    currentIndex,
    currentIndex + MOVIES_PER_PAGE
  );

  const results = await Promise.all(
    titles.map((title) => searchMovies(title))
  );

  const movies = results
    .map((result) => result.movies[0])
    .filter(Boolean);

  movies.forEach((movie) => {
    movieList.appendChild(createMovieCard(movie));
  });

  currentIndex += MOVIES_PER_PAGE;

  if (currentIndex >= trendingTitles.length) {
    loadMoreButton.disabled = true;
    loadMoreButton.textContent = "Tous les films sont affichés";
  }
}

loadMoreButton.addEventListener("click", loadMoreMovies);

loadMoreMovies();
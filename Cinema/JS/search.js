import { searchMovies } from "./api.js";

const searchInput = document.querySelector("#search-input");
const resultsList = document.querySelector("#results");
const status = document.querySelector("#search-status");
const loadMoreButton = document.querySelector("#load-more");

let currentPage = 1;
let currentQuery = "";
let totalResults = 0;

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

  listItem.append(poster, title, link);
  return listItem;
}

async function search() {
  const query = searchInput.value.trim();

  if (query.length < 2) {
    resultsList.innerHTML = "";
    status.textContent = "Entrez au moins deux caractères.";
    loadMoreButton.hidden = true;
    return;
  }

  if (query !== currentQuery) {
    currentQuery = query;
    currentPage = 1;
    resultsList.innerHTML = "";
  }

  status.textContent = "Recherche en cours…";

  try {
    const data = await searchMovies(currentQuery, currentPage);
    totalResults = data.totalResults;

    data.movies.forEach((movie) => {
      resultsList.appendChild(createMovieCard(movie));
    });

    const shown = resultsList.children.length;

    if (shown === 0) {
      status.textContent = "Aucun résultat trouvé.";
      loadMoreButton.hidden = true;
    } else {
      status.textContent = `${shown} résultat(s) sur ${totalResults}.`;
      loadMoreButton.hidden = shown >= totalResults;
    }
  } catch (error) {
    status.textContent = "Une erreur est survenue lors de la recherche.";
  }
}

searchInput.addEventListener("input", () => {
  clearTimeout(searchInput.debounceTimer);

  searchInput.debounceTimer = setTimeout(search, 400);
});

loadMoreButton.addEventListener("click", () => {
  currentPage += 1;
  search();
});
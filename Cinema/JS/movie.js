import { getMovieDetails } from "./api.js";

const container = document.querySelector("#movie-details");
const loading = document.querySelector("#loading");

function formatFrenchDate(date) {
  if (!date || date === "N/A") return "Date inconnue";

  const [month, day, year] = date.split("/");

  return `${day}/${month}/${year}`;
}

function createDetailElement(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

async function displayMovie() {
  const movieId = new URLSearchParams(window.location.search).get("id");

  if (!movieId) {
    loading.textContent = "Aucun film sélectionné.";
    return;
  }

  try {
    const movie = await getMovieDetails(movieId);

    container.innerHTML = "";

    const title = createDetailElement("h2", movie.Title);
    const poster = document.createElement("img");
    poster.src = movie.Poster !== "N/A" ? movie.Poster : "";
    poster.alt = `Affiche du film ${movie.Title}`;

    const plot = createDetailElement("p", movie.Plot);
    const genre = createDetailElement("p", `Genre : ${movie.Genre}`);
    const actors = createDetailElement("p", `Acteurs : ${movie.Actors}`);
    const dvd = createDetailElement(
      "p",
      `Sortie DVD : ${formatFrenchDate(movie.DVD)}`
    );

    const ratings = document.createElement("p");
    ratings.textContent = `Notes : ${
      movie.Ratings.map((rating) => `${rating.Source} : ${rating.Value}`).join(", ")
    }`;

    container.append(title, poster, plot, genre, actors, dvd, ratings);
  } catch (error) {
    loading.textContent = "Impossible d’afficher ce film.";
  }
}

displayMovie();
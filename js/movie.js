import { getMovieDetails, getSimilarMovies } from "./api.js";
import { addFavorite, removeFavorite, isFavorite } from "./storage.js";

const detailsContainer = document.getElementById("movieDetails");
const similarGrid = document.getElementById("similarMovies");

const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");

if (!movieId) {
    detailsContainer.innerHTML = "<p>Movie not found.</p>";
    throw new Error("Missing movie id");
}

async function loadMovieDetails() {
    try {
        const movie = await getMovieDetails(movieId);
        renderDetails(movie);
        const similar = await getSimilarMovies(movieId);
        renderSimilar(similar);
    } catch (error) {
        detailsContainer.innerHTML = `<p>Failed to load movie details.</p>`;
        console.error(error);
    }
}

function renderDetails(movie) {
    const title = movie.title || movie.name || "Untitled";
    const overview = movie.overview || "No overview available.";
    const releaseDate = movie.release_date || "N/A";
    const rating = movie.vote_average != null ? movie.vote_average.toFixed(1) : "N/A";
    const posterPath = movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : "https://via.placeholder.com/500x750?text=No+Image";

    detailsContainer.innerHTML = `
        <div class="poster">
            <img src="${posterPath}" alt="${title} poster" />
        </div>
        <div class="details">
            <h1>${title}</h1>
            <div class="meta">
                <span>⭐ ${rating}</span>
                <span>📅 ${releaseDate}</span>
            </div>
            <p>${overview}</p>
            <button class="btn" id="favBtn">
                ${isFavorite(movie.id) ? "Remove ❤️" : "Add ❤️"}
            </button>
        </div>
    `;

    const favBtn = detailsContainer.querySelector("#favBtn");
    favBtn.addEventListener("click", () => {
        if (isFavorite(movie.id)) {
            removeFavorite(movie.id);
            favBtn.textContent = "Add ❤️";
        } else {
            addFavorite(movie);
            favBtn.textContent = "Remove ❤️";
        }
    });
}

function renderSimilar(movies) {
    similarGrid.innerHTML = "";
    if (!movies || movies.length === 0) {
        similarGrid.innerHTML = "<p>No similar movies found.</p>";
        return;
    }

    movies.forEach((movie, index) => {
        const card = document.createElement("div");
        card.className = "movie-card";
        card.style.setProperty("--i", index);

        const posterPath = movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : "https://via.placeholder.com/500x750?text=No+Image";

        card.innerHTML = `
            <img src="${posterPath}" alt="${movie.title || movie.name}" />
            <div class="movie-info">
                <h3>${movie.title || movie.name}</h3>
                <p>⭐ ${movie.vote_average != null ? movie.vote_average.toFixed(1) : "N/A"}</p>
            </div>
        `;

        card.addEventListener("click", () => {
            window.location.href = `movie.html?id=${movie.id}`;
        });

        similarGrid.appendChild(card);
    });
}

loadMovieDetails();

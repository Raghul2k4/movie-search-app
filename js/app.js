import { getTrendingMovies, searchMovies } from "./api.js";
import { addFavorite, removeFavorite, isFavorite } from "./storage.js";
import { initializeSearch } from "./search.js";

const grid = document.getElementById("movieGrid");
const searchInput = document.getElementById("searchInput");

function renderMovies(movies) {
    grid.innerHTML = "";

    if (!movies || movies.length === 0) {
        grid.innerHTML = "<p>No movies found.</p>";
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
                <button class="btn" data-id="${movie.id}">
                    ${isFavorite(movie.id) ? "Remove ❤️" : "Add ❤️"}
                </button>
            </div>
        `;

        card.addEventListener("click", (e) => {
            if (e.target.tagName !== "BUTTON") {
                window.location.href = `movie.html?id=${movie.id}`;
            }
        });

        card.querySelector("button").addEventListener("click", () => {
            if (isFavorite(movie.id)) {
                removeFavorite(movie.id);
            } else {
                addFavorite(movie);
            }
            loadTrending();
        });

        grid.appendChild(card);
    });
}

async function loadTrending() {
    const movies = await getTrendingMovies();
    renderMovies(movies);
}

async function handleSearch(query) {
    if (query.trim() === "") {
        await loadTrending();
    } else {
        const results = await searchMovies(query);
        renderMovies(results);
    }
}

initializeSearch(searchInput, handleSearch);
loadTrending();
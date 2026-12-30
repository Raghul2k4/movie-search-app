const KEY = "favorites";

export function getFavorites() {
    return JSON.parse(localStorage.getItem(KEY)) || [];
}

export function addFavorite(movie) {
    let favs = getFavorites();
    if (!favs.find(m => m.id === movie.id)) {
        favs.push(movie);
    }
    localStorage.setItem(KEY, JSON.stringify(favs));
}

export function removeFavorite(id) {
    let favs = getFavorites();
    favs = favs.filter(m => m.id !== id);
    localStorage.setItem(KEY, JSON.stringify(favs));
}

export function isFavorite(id) {
    return getFavorites().some(m => m.id === id);
}
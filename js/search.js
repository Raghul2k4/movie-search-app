export function debounce(callback, delay = 500) {
    let timer;

    return (...args) => {
        clearTimeout(timer);

        timer = setTimeout(() => {
            callback(...args);
        }, delay);
    };
}

/**
 * Attach search functionality to an input element
 *
 * @param {HTMLInputElement} input
 * @param {Function} searchFunction
 */
export function initializeSearch(input, searchFunction) {

    const handleSearch = debounce(async (event) => {
        const query = event.target.value.trim();

        await searchFunction(query);
    }, 500);

    input.addEventListener("input", handleSearch);
}
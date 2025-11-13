// --- Storage Utility Functions ---

/**
 * Initializes the session storage with default values if it's empty.
 * This ensures all pages have access to the same "database".
 */
function initializeStorage() {
  if (!sessionStorage.getItem('candidates')) {
    // Set default candidates
    sessionStorage.setItem('candidates', JSON.stringify(["Alice", "Bob", "Charlie"]));
  }
  if (!sessionStorage.getItem('mockUserDatabase')) {
    // Set empty user DB
    sessionStorage.setItem('mockUserDatabase', JSON.stringify({}));
  }
  if (!sessionStorage.getItem('mockVoteDatabase')) {
    // Set empty vote DB
    sessionStorage.setItem('mockVoteDatabase', JSON.stringify({}));
  }
}

/**
 * Loads a value from session storage and parses it as JSON.
 * @param {string} key The key to retrieve (e.g., 'candidates')
 * @returns {any} The parsed JavaScript object or array.
 */
function loadFromStorage(key) {
  const value = sessionStorage.getItem(key);
  try {
    return JSON.parse(value);
  } catch (e) {
    console.error(`Error parsing JSON from sessionStorage for key "${key}":`, e);
    return null;
  }
}

/**
 * Saves a JavaScript value to session storage as a JSON string.
 * @param {string} key The key to save to (e.g., 'candidates')
 * @param {any} value The JavaScript object or array to save.
 */
function saveToStorage(key, value) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`Error stringifying JSON for sessionStorage key "${key}":`, e);
  }
}
// --- Global variable for this page
let currentUser = null;

/**
 * Populates the candidate dropdown list from session storage.
 */
function populateCandidateLists() {
  const userSelect = document.getElementById("candidate");
  const candidates = loadFromStorage('candidates');
  
  userSelect.innerHTML = '<option value="">-- Select Candidate --</option>'; // Clear
  
  if (candidates) {
    candidates.forEach(name => {
      userSelect.innerHTML += `<option value="${name}">${name}</option>`;
    });
  }
}

/**
 * Casts a vote, saving it to session storage.
 */
function vote() {
  const candidate = document.getElementById("candidate").value;
  if (!candidate) {
    alert("Please select a candidate to vote for.");
    return;
  }

  let voteDB = loadFromStorage('mockVoteDatabase');

  if (voteDB[currentUser]) {
    alert("You have already voted!");
  } else {
    voteDB[currentUser] = candidate;
    saveToStorage('mockVoteDatabase', voteDB);
    alert("Vote cast successfully for " + candidate + "!");
    window.close(); // Close window after voting
  }
}

/**
 * Logs the user out by clearing the session item and closing the window.
 */
function logout() {
  sessionStorage.removeItem('loggedInUser');
  window.close();
}

// --- Page Initialization ---
document.addEventListener('DOMContentLoaded', () => {
  // Check if user is logged in
  currentUser = sessionStorage.getItem('loggedInUser');
  
  // Security check: If not logged in or is admin, deny access
  if (!currentUser || currentUser === 'admin') {
    alert("Access Denied. Please log in.");
    window.close();
    return;
  }
  
  // If logged in, personalize the page
  document.getElementById('username-display').textContent = currentUser;
  
  // Load the candidates into the dropdown
  populateCandidateLists();
});
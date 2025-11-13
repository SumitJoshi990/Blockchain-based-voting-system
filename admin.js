/**
 * Populates all candidate dropdowns from the master list in session storage.
 */
function populateCandidateLists() {
  const adminSelect = document.getElementById("remove-candidate-select");
  const candidates = loadFromStorage('candidates');

  adminSelect.innerHTML = '<option value="">-- Select Candidate to Remove --</option>'; // Clear

  if (candidates) {
    candidates.forEach(name => {
      adminSelect.innerHTML += `<option value="${name}">${name}</option>`;
    });
  }
}

/**
 * Adds a new candidate to the list in session storage.
 */
function addCandidate() {
  const newName = document.getElementById("new-candidate-name").value;
  let candidates = loadFromStorage('candidates');

  if (!newName) {
    alert("Please enter a name.");
    return;
  }
  if (candidates.includes(newName)) {
    alert("This candidate already exists!");
    return;
  }

  candidates.push(newName);
  saveToStorage('candidates', candidates); // Save back to storage
  
  populateCandidateLists(); // Refresh dropdown
  document.getElementById("new-candidate-name").value = ""; // Clear input
  alert(`Candidate ${newName} added successfully.`);
}

/**
 * Removes a candidate from the list in session storage.
 */
function removeCandidate() {
  const nameToRemove = document.getElementById("remove-candidate-select").value;
  let candidates = loadFromStorage('candidates');

  if (!nameToRemove) {
    alert("Please select a candidate to remove.");
    return;
  }

  const index = candidates.indexOf(nameToRemove);
  if (index > -1) {
    candidates.splice(index, 1);
  }

  saveToStorage('candidates', candidates); // Save back to storage
  populateCandidateLists(); // Refresh dropdown
  alert(`Candidate ${nameToRemove} removed successfully.`);
}

/**
 * Fetches and tallies results from session storage.
 */
function fetchResults() {
  let results = {};
  const candidates = loadFromStorage('candidates');
  const voteDB = loadFromStorage('mockVoteDatabase');

  // Initialize results object from the master candidates list
  candidates.forEach(name => {
    results[name] = 0;
  });

  // Tally votes
  for (const user in voteDB) {
    const vote = voteDB[user];
    if (results.hasOwnProperty(vote)) {
      results[vote]++;
    } else {
      // Handles votes for candidates who were later removed
      results[vote] = 1;
    }
  }
  
  const totalVotes = Object.keys(voteDB).length;
  results["TOTAL_VOTES"] = totalVotes;

  document.getElementById("results").innerText = JSON.stringify(results, null, 2);
}

/**
 * Logs the admin out and closes the window.
 */
function logout() {
  sessionStorage.removeItem('loggedInUser');
  window.close();
}

// --- Page Initialization ---
document.addEventListener('DOMContentLoaded', () => {
  // Security check: Ensure only 'admin' can see this page
  const loggedInUser = sessionStorage.getItem('loggedInUser');
  if (loggedInUser !== 'admin') {
    alert("Access Denied. You must be an admin.");
    window.close();
    return;
  }
  
  // If admin, load the page data
  populateCandidateLists();
  fetchResults();
});
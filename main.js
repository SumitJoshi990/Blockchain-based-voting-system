// --- Initialize Storage on Load ---
initializeStorage();

// --- Tab Switching ---
function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));

  if (tab === 'user') {
    document.querySelector('.tab-btn:nth-child(1)').classList.add('active');
    document.getElementById('user').classList.add('active');
  } else {
    document.querySelector('.tab-btn:nth-child(2)').classList.add('active');
    document.getElementById('admin').classList.add('active');
  }
}

function toggleUserMode() {
  const loginFields = document.getElementById("login-fields");
  const regFields = document.getElementById("register-fields");

  if (regFields.style.display === "none") {
    loginFields.style.display = "none";
    regFields.style.display = "block";
  } else {
    loginFields.style.display = "block";
    regFields.style.display = "none";
  }
}

// --- User Functions ---

function register() {
  const username = document.getElementById("reg-username").value;
  const password = document.getElementById("reg-password").value;
  
  // Load the current database
  let userDB = loadFromStorage('mockUserDatabase');

  if (!username || !password) {
    alert("Please enter both a username and password.");
    return;
  }

  if (userDB[username]) {
    alert("Username already taken!");
  } else {
    userDB[username] = password;
    // Save the updated database
    saveToStorage('mockUserDatabase', userDB);
    alert("User registered successfully! Please log in.");
    toggleUserMode(); // Flip back to login
  }
}

function login() {
  const username = document.getElementById("login-username").value;
  const password = document.getElementById("login-password").value;
  
  let userDB = loadFromStorage('mockUserDatabase');

  if (userDB[username] && userDB[username] === password) {
    // --- SUCCESS ---
    // Save the logged-in user to the session
    sessionStorage.setItem('loggedInUser', username);
    // Open the new window
    window.open('user.html', '_blank', 'width=600,height=500');
  } else {
    alert("Invalid username or password!");
  }
}

// --- Admin Function ---

function adminLogin() {
  const username = document.getElementById("admin-username").value;
  const password = document.getElementById("admin-password").value;

  if (username === "admin" && password === "admin123") {
    // --- SUCCESS ---
    // Save 'admin' as the logged-in user
    sessionStorage.setItem('loggedInUser', 'admin');
    // Open the new window
    window.open('admin.html', '_blank', 'width=600,height=800');
  } else {
    alert("Invalid admin credentials!");
  }
}
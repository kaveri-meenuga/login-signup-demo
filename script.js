// Demo only: data is saved in the browser's localStorage.
// Never store real passwords or personal data this way in a real app.

const STORE_KEY = "demoUsers";
const WELCOME_NAME = "Kaveri"; // change to currentUser.name to show the signed-in name

// The three screens
const loginPage = document.getElementById("loginPage");
const signupPage = document.getElementById("signupPage");
const welcomePage = document.getElementById("welcomePage");

// Show one screen and hide the other two
function showPage(page) {
  loginPage.hidden = page !== "login";
  signupPage.hidden = page !== "signup";
  welcomePage.hidden = page !== "welcome";
}

// Read and write the saved users
function getUsers() {
  return JSON.parse(localStorage.getItem(STORE_KEY)) || [];
}
function saveUsers(users) {
  localStorage.setItem(STORE_KEY, JSON.stringify(users));
}

// Show a small message under a form
function setMessage(id, text, ok) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.className = "message" + (text ? (ok ? " ok" : " error") : "");
}

// --- Sign Up ---
document.getElementById("signupForm").addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim().toLowerCase();
  const password = document.getElementById("signupPassword").value;
  const confirm = document.getElementById("confirmPassword").value;

  if (!name || !email || !password || !confirm) {
    setMessage("signupMessage", "Please fill in all fields.");
    return;
  }
  if (password !== confirm) {
    setMessage("signupMessage", "Passwords do not match.");
    return;
  }
  if (getUsers().some(function (user) { return user.email === email; })) {
    setMessage("signupMessage", "This email is already registered.");
    return;
  }

  const users = getUsers();
  users.push({ name: name, email: email, password: password });
  saveUsers(users);

  this.reset();
  setMessage("signupMessage", "");
  setMessage("loginMessage", "Account created. Please log in.", true);
  showPage("login");
});

// --- Login ---
document.getElementById("loginForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;

  const user = getUsers().find(function (u) {
    return u.email === email && u.password === password;
  });

  if (!user) {
    setMessage("loginMessage", "Wrong email or password.");
    return;
  }

  document.getElementById("welcomeText").textContent = "Welcome, " + WELCOME_NAME + "!";
  this.reset();
  setMessage("loginMessage", "");
  showPage("welcome");
});

// --- Links and Logout ---
document.getElementById("goSignUp").addEventListener("click", function (event) {
  event.preventDefault();
  setMessage("loginMessage", "");
  showPage("signup");
});

document.getElementById("goLogin").addEventListener("click", function (event) {
  event.preventDefault();
  setMessage("signupMessage", "");
  showPage("login");
});

document.getElementById("logoutBtn").addEventListener("click", function () {
  document.getElementById("loginForm").reset();
  setMessage("loginMessage", "");
  showPage("login");
});

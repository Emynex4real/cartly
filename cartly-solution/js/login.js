// =========================================================
// LOGIN.JS - used by login.html
// =========================================================
// WHAT THIS FILE DOES
//   - checks the email and password against the saved users
//   - logs the user in and opens the dashboard
//
// YOUR HTML NEEDS
//   #login-form, #login-message, #email, #password
//
// Build signup.js first, so that you have accounts to log in with.
// =========================================================


// ---------------------------------------------------------
// STEP 1: Get the form and its inputs
// ---------------------------------------------------------
const loginForm = document.querySelector("#login-form");
const loginMessage = document.querySelector("#login-message");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");


// ---------------------------------------------------------
// STEP 2: Show a red message above the form
// ---------------------------------------------------------
function showMessage(text) {
  loginMessage.textContent = text;
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Element/classList
  loginMessage.classList.add("show");
}


// ---------------------------------------------------------
// STEP 3: Read all the users from localStorage
// ---------------------------------------------------------
// localStorage is a small storage box inside the browser. It
// keeps data even after the page is closed, but it can only
// keep TEXT. Our users are saved under the key "users".
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
function getUsers() {
  // 1. Get the saved text. It is null if nothing was saved yet.
  const savedText = localStorage.getItem("users");

  // 2. If nothing was saved, give back an empty array
  if (savedText === null) {
    return [];
  }

  // 3. JSON.parse() turns the text back into a real array
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse
  const users = JSON.parse(savedText);
  return users;
}


// ---------------------------------------------------------
// STEP 4: Log in when the form is sent
// ---------------------------------------------------------
loginForm.addEventListener("submit", (event) => {
  // stop the page from reloading
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault
  event.preventDefault();

  // 1. Read what the user typed
  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;

  // 2. No box may be empty. return stops the function here.
  if (email === "" || password === "") {
    showMessage("Please enter your email and password.");
    return;
  }

  // 3. Look for a user with this email AND this password
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find
  const users = getUsers();
  const matchingUser = users.find((user) => {
    return user.email === email && user.password === password;
  });

  // 4. Nobody matched
  if (!matchingUser) {
    showMessage("Incorrect email or password.");
    return;
  }

  // 5. Remember who is logged in
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify
  localStorage.setItem("currentUser", JSON.stringify(matchingUser));

  // 6. Open the dashboard
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Window/location
  window.location.href = "dashboard.html";
});

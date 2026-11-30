// =========================================================
// LOGIN.JS - used by login.html
// =========================================================
// WHAT THIS FILE DOES
//   - sends logged-in users to the dashboard
//   - shows / hides the password
//   - checks the email and password against the saved users
//
// YOUR HTML NEEDS
//   #login-form, #login-alert, #email, #password, #email-error,
//   #password-error, and a .toggle-password button right after the
//   password input
//
// Build signup.js first, so that you have accounts to log in with.
// =========================================================


// ---------------------------------------------------------
// STEP 1: Read all the users from localStorage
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
// STEP 2: Find the user who is logged in
// ---------------------------------------------------------
// When someone logs in, we save their id under "currentUserId".
function getCurrentUser() {
  // 1. Get the saved id. It is text, so Number() turns it into a number.
  const savedId = localStorage.getItem("currentUserId");
  const currentUserId = Number(savedId);

  // 2. Get every user
  const users = getUsers();

  // 3. find() gives back the first user with that id.
  //    If nobody matches, it gives back undefined.
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find
  const currentUser = users.find((user) => {
    return user.id === currentUserId;
  });

  return currentUser;
}


// ---------------------------------------------------------
// STEP 3: Already logged in? Go to the dashboard
// ---------------------------------------------------------
const loggedInUser = getCurrentUser();

if (loggedInUser) {
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Window/location
  window.location.href = "dashboard.html";
}


// ---------------------------------------------------------
// STEP 4: The eye icons that show and hide a password
// ---------------------------------------------------------
const eyeButtons = document.querySelectorAll(".toggle-password");

eyeButtons.forEach((eyeButton) => {
  eyeButton.addEventListener("click", () => {
    // the password input comes just before the button in the HTML
    // Read: https://developer.mozilla.org/en-US/docs/Web/API/Element/previousElementSibling
    const input = eyeButton.previousElementSibling;
    const icon = eyeButton.querySelector("i");

    if (input.type === "password") {
      input.type = "text"; // show the password
      icon.className = "fa-regular fa-eye-slash";
    } else {
      input.type = "password"; // hide it again
      icon.className = "fa-regular fa-eye";
    }
  });
});


// ---------------------------------------------------------
// STEP 5: Show or clear the red error text under an input
// ---------------------------------------------------------
// The error element's id must be the input's id + "-error",
// for example "email" and "email-error".
// To clear an error, pass an empty message "".
function setError(input, message) {
  const errorBox = document.querySelector(`#${input.id}-error`);
  errorBox.textContent = message;

  if (message === "") {
    input.classList.remove("invalid"); // normal border
  } else {
    input.classList.add("invalid"); // red border
  }
}


// ---------------------------------------------------------
// STEP 6: Get the form and its inputs
// ---------------------------------------------------------
const loginForm = document.querySelector("#login-form");
const loginAlert = document.querySelector("#login-alert");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");


// ---------------------------------------------------------
// STEP 7: Log in when the form is sent
// ---------------------------------------------------------
loginForm.addEventListener("submit", (event) => {
  // stop the page from reloading
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault
  event.preventDefault();

  // hide any old message
  loginAlert.className = "alert";

  // 1. Read what the user typed (emails are saved in small letters)
  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;

  // 2. Check that the email box is not empty
  if (email === "") {
    setError(emailInput, "Please enter your email");
  } else {
    setError(emailInput, "");
  }

  // 3. Check that the password box is not empty
  if (password === "") {
    setError(passwordInput, "Please enter your password");
  } else {
    setError(passwordInput, "");
  }

  if (email === "" || password === "") {
    return;
  }

  // 4. Look for a user with this email AND this password
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find
  const users = getUsers();
  const matchingUser = users.find((user) => {
    return user.email === email && user.password === password;
  });

  // 5. Nobody matched
  if (!matchingUser) {
    loginAlert.textContent = "Incorrect email or password.";
    loginAlert.className = "alert alert-error show";
    return;
  }

  // 6. Remember who is logged in
  localStorage.setItem("currentUserId", matchingUser.id);

  loginAlert.textContent = `Welcome back, ${matchingUser.fullName}! Redirecting...`;
  loginAlert.className = "alert alert-success show";

  // 7. Wait 1 second, then go to the dashboard
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout
  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 1000);
});

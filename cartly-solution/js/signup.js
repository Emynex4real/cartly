// =========================================================
// SIGNUP.JS - used by signup.html
// =========================================================
// WHAT THIS FILE DOES
//   - sends logged-in users to the dashboard
//   - shows / hides the passwords
//   - checks the form
//   - saves the new account and logs the user in
//
// YOUR HTML NEEDS
//   #signup-form, #signup-alert, #fullName, #email, #password,
//   #confirmPassword, #terms (a checkbox), an error element for each
//   of them (#fullName-error and so on), and a .toggle-password button
//   right after each password input
//
// Build the steps in order and test each one in the browser
// (F12 -> Console shows your errors) before the next.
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
// STEP 3: Save all the users to localStorage
// ---------------------------------------------------------
function saveUsers(users) {
  // 1. JSON.stringify() turns the array into text
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify
  const usersAsText = JSON.stringify(users);

  // 2. Save the text under the key "users"
  localStorage.setItem("users", usersAsText);
}


// ---------------------------------------------------------
// STEP 4: Already logged in? Go to the dashboard
// ---------------------------------------------------------
const loggedInUser = getCurrentUser();

if (loggedInUser) {
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Window/location
  window.location.href = "dashboard.html";
}


// ---------------------------------------------------------
// STEP 5: The eye icons that show and hide a password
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
// STEP 6: Show or clear the red error text under an input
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
// STEP 7: Check that an email looks correct
// ---------------------------------------------------------
// The pattern below is a "regular expression". It means:
// some text, then @, then some text, then a dot, then some text.
// test() gives back true or false.
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test
function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}


// ---------------------------------------------------------
// STEP 8: Get the form and its inputs
// ---------------------------------------------------------
const signupForm = document.querySelector("#signup-form");
const signupAlert = document.querySelector("#signup-alert");

const fullNameInput = document.querySelector("#fullName");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const confirmInput = document.querySelector("#confirmPassword");
const termsInput = document.querySelector("#terms");


// ---------------------------------------------------------
// STEP 9: Check every input
// ---------------------------------------------------------
// Gives back true if the whole form is correct.
function validateSignup() {
  let isFormValid = true;

  // 1. Read what the user typed
  const fullName = fullNameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const confirmPassword = confirmInput.value;

  // 2. Name: at least 3 characters
  if (fullName.length < 3) {
    setError(fullNameInput, "Please enter your full name");
    isFormValid = false;
  } else {
    setError(fullNameInput, "");
  }

  // 3. Email: must look correct
  if (!isValidEmail(email)) {
    setError(emailInput, "Please enter a valid email");
    isFormValid = false;
  } else {
    setError(emailInput, "");
  }

  // 4. Password: at least 6 characters
  if (password.length < 6) {
    setError(passwordInput, "Password must be at least 6 characters");
    isFormValid = false;
  } else {
    setError(passwordInput, "");
  }

  // 5. Both passwords must be the same
  if (confirmPassword !== password || confirmPassword === "") {
    setError(confirmInput, "Passwords do not match");
    isFormValid = false;
  } else {
    setError(confirmInput, "");
  }

  // 6. The checkbox must be ticked
  // Read: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/checkbox
  if (!termsInput.checked) {
    setError(termsInput, "You must accept the terms");
    isFormValid = false;
  } else {
    setError(termsInput, "");
  }

  return isFormValid;
}


// ---------------------------------------------------------
// STEP 10: Create the account when the form is sent
// ---------------------------------------------------------
signupForm.addEventListener("submit", (event) => {
  // stop the page from reloading
  event.preventDefault();

  // hide any old message
  signupAlert.classList.remove("show");

  // 1. Stop if something is wrong
  const isFormValid = validateSignup();

  if (!isFormValid) {
    return;
  }

  // 2. Is the email already used?
  const users = getUsers();
  const email = emailInput.value.trim().toLowerCase();

  // some() answers: "does ANY user have this email?" (true / false)
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/some
  const isEmailTaken = users.some((user) => {
    return user.email === email;
  });

  if (isEmailTaken) {
    signupAlert.textContent = "An account with this email already exists.";
    signupAlert.classList.add("show");
    return;
  }

  // 3. Build the new user object
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/now
  const newUser = {
    id: Date.now(), // a quick way to get a unique number
    fullName: fullNameInput.value.trim(),
    email: email,
    password: passwordInput.value, // never save passwords like this on a real website
    phone: "",
    address: "",
    createdAt: new Date().toISOString(), // the date and time right now
    cart: [],
    wishlist: [],
    orders: [],
  };

  // 4. Add the user to the array and save it
  users.push(newUser);
  saveUsers(users);

  // 5. Log them in and go to the dashboard
  localStorage.setItem("currentUserId", newUser.id);
  window.location.href = "dashboard.html";
});

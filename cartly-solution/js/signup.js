// =========================================================
// SIGNUP.JS - used by signup.html
// =========================================================
// WHAT THIS FILE DOES
//   - checks the form
//   - saves the new account
//   - sends the user to the log in page
//
// YOUR HTML NEEDS
//   #signup-form, #signup-message, #name, #email, #password
//
// Build the steps in order and test each one in the browser
// (F12 -> Console shows your errors) before the next.
// =========================================================


// ---------------------------------------------------------
// STEP 1: Get the form and its inputs
// ---------------------------------------------------------
const signupForm = document.querySelector("#signup-form");
const signupMessage = document.querySelector("#signup-message");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");


// ---------------------------------------------------------
// STEP 2: Show a red message above the form
// ---------------------------------------------------------
function showMessage(text) {
  signupMessage.textContent = text;
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Element/classList
  signupMessage.classList.add("show");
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
// STEP 4: Create the account when the form is sent
// ---------------------------------------------------------
signupForm.addEventListener("submit", (event) => {
  // stop the page from reloading
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault
  event.preventDefault();

  // 1. Read what the user typed.
  //    trim() removes spaces at the start and end.
  //    Emails are saved in small letters.
  const name = nameInput.value.trim();
  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;

  // 2. No box may be empty. return stops the function here.
  if (name === "" || email === "" || password === "") {
    showMessage("Please fill in all the boxes.");
    return;
  }

  // 3. The password needs at least 6 characters
  if (password.length < 6) {
    showMessage("Password must be at least 6 characters.");
    return;
  }

  // 4. Is the email already used?
  //    find() gives back the first user that matches,
  //    or undefined if nobody matches.
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find
  const users = getUsers();
  const userWithSameEmail = users.find((user) => {
    return user.email === email;
  });

  if (userWithSameEmail) {
    showMessage("An account with this email already exists.");
    return;
  }

  // 5. Build the new user and add it to the array
  const newUser = {
    name: name,
    email: email,
    password: password, // never save passwords like this on a real website
  };
  users.push(newUser);

  // 6. Save the array. JSON.stringify() turns it into text.
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify
  localStorage.setItem("users", JSON.stringify(users));

  // 7. Go to the log in page
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Window/location
  window.location.href = "login.html";
});

// =========================================================
// ABOUT.JS - used by about.html
// =========================================================
// WHAT THIS FILE DOES
//   - opens the mobile menu
//   - shows "My Dashboard" to logged-in users
//   - puts the year in the footer
//
// YOUR HTML NEEDS
//   .nav-toggle (with an <i> inside), .mobile-menu,
//   .auth-links, #year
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
// STEP 3: Mobile menu (the hamburger button)
// ---------------------------------------------------------
// querySelector() finds the FIRST element that matches a CSS selector.
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector
const navToggle = document.querySelector(".nav-toggle");
const navIcon = navToggle.querySelector("i");
const mobileMenu = document.querySelector(".mobile-menu");

// addEventListener() runs our function every time the button is clicked
// Read: https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener
navToggle.addEventListener("click", () => {
  // toggle() adds the class if it is missing and removes it if it is there
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Element/classList
  mobileMenu.classList.toggle("show-menu");

  // swap the icon between the "bars" and the "X"
  navIcon.classList.toggle("fa-bars");
  navIcon.classList.toggle("fa-xmark");
});


// ---------------------------------------------------------
// STEP 4: Show "My Dashboard" if someone is logged in
// ---------------------------------------------------------
const loggedInUser = getCurrentUser();

if (loggedInUser) {
  // querySelectorAll() finds EVERY element that matches
  // (the top menu and the mobile menu both have these buttons)
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll
  const authBoxes = document.querySelectorAll(".auth-links");

  authBoxes.forEach((authBox) => {
    // innerHTML replaces everything inside the box
    // Read: https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML
    authBox.innerHTML = `<a href="dashboard.html" class="btn">
      <i class="fa-solid fa-gauge"></i> My Dashboard
    </a>`;
  });
}


// ---------------------------------------------------------
// STEP 5: Put the current year in the footer
// ---------------------------------------------------------
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getFullYear
const today = new Date();
const currentYear = today.getFullYear();

const yearText = document.querySelector("#year");
// textContent changes the text inside an element
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent
yearText.textContent = currentYear;

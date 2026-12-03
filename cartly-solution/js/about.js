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
// STEP 1: Mobile menu (the hamburger button)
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
// STEP 2: Show "My Dashboard" if someone is logged in
// ---------------------------------------------------------
// login.js saves the user under "currentUser". getItem() gives
// back null when nothing is saved.
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Storage/getItem
const savedUser = localStorage.getItem("currentUser");

if (savedUser !== null) {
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
// STEP 3: Put the current year in the footer
// ---------------------------------------------------------
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getFullYear
const today = new Date();
const currentYear = today.getFullYear();

const yearText = document.querySelector("#year");
// textContent changes the text inside an element
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent
yearText.textContent = currentYear;

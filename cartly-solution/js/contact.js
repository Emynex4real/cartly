// =========================================================
// CONTACT.JS - used by contact.html
// =========================================================
// WHAT THIS FILE DOES
//   - opens the mobile menu
//   - shows "My Dashboard" to logged-in users
//   - puts the year in the footer
//   - checks the contact form
//   - opens and closes the FAQ questions
//
// YOUR HTML NEEDS
//   .nav-toggle (with an <i> inside), .mobile-menu, .auth-links, #year,
//   #contact-form, #contact-success, #name, #email, #subject, #message,
//   an error element for each input (#name-error and so on),
//   .faq elements, each with a .faq-question inside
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
const contactForm = document.querySelector("#contact-form");
const successAlert = document.querySelector("#contact-success");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const subjectInput = document.querySelector("#subject");
const messageInput = document.querySelector("#message");


// ---------------------------------------------------------
// STEP 9: Check the form when it is sent
// ---------------------------------------------------------
contactForm.addEventListener("submit", (event) => {
  // stop the page from reloading
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault
  event.preventDefault();

  // we start by believing the form is correct
  let isFormValid = true;

  // 1. Read what the user typed
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const subject = subjectInput.value;
  const message = messageInput.value.trim();

  // 2. Check the name
  if (name === "") {
    setError(nameInput, "Please enter your name");
    isFormValid = false;
  } else {
    setError(nameInput, "");
  }

  // 3. Check the email
  if (!isValidEmail(email)) {
    setError(emailInput, "Please enter a valid email");
    isFormValid = false;
  } else {
    setError(emailInput, "");
  }

  // 4. Check the subject
  if (subject === "") {
    setError(subjectInput, "Please choose a subject");
    isFormValid = false;
  } else {
    setError(subjectInput, "");
  }

  // 5. Check the message
  if (message.length < 10) {
    setError(messageInput, "Message must be at least 10 characters");
    isFormValid = false;
  } else {
    setError(messageInput, "");
  }

  // 6. Everything is correct: show the success message
  if (isFormValid) {
    successAlert.classList.add("show");
    contactForm.reset(); // empty the form

    // hide the message after 4 seconds
    // Read: https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout
    setTimeout(() => {
      successAlert.classList.remove("show");
    }, 4000);
  }
});


// ---------------------------------------------------------
// STEP 10: The FAQ questions (only one open at a time)
// ---------------------------------------------------------
const faqs = document.querySelectorAll(".faq");

// forEach() runs the function once for every FAQ
// Read: https://developer.mozilla.org/en-US/docs/Web/API/NodeList/forEach
faqs.forEach((faq) => {
  const question = faq.querySelector(".faq-question");

  question.addEventListener("click", () => {
    // 1. Close every OTHER question
    faqs.forEach((otherFaq) => {
      if (otherFaq !== faq) {
        otherFaq.classList.remove("open");
      }
    });

    // 2. Open this one (or close it if it was open)
    faq.classList.toggle("open");
  });
});

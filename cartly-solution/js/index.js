// =========================================================
// INDEX.JS - used by index.html (the Home page)
// =========================================================
// WHAT THIS FILE DOES
//   - opens the mobile menu
//   - shows "My Dashboard" to logged-in users
//   - puts the year in the footer
//   - checks the newsletter form
//   - shows the featured products
//
// YOUR HTML NEEDS
//   .nav-toggle (with an <i> inside), .mobile-menu, .auth-links,
//   #year, .newsletter-form (with an input), .newsletter-message,
//   #featured-products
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
// STEP 6: Check that an email looks correct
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
// STEP 7: The newsletter form
// ---------------------------------------------------------
const newsletterForm = document.querySelector(".newsletter-form");
const newsletterInput = newsletterForm.querySelector("input");
const newsletterMessage = document.querySelector(".newsletter-message");

newsletterForm.addEventListener("submit", (event) => {
  // stop the page from reloading when the form is sent
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault
  event.preventDefault();

  // trim() removes spaces at the start and end
  const email = newsletterInput.value.trim();

  if (!isValidEmail(email)) {
    newsletterMessage.textContent = "Please enter a valid email address.";
    return; // stop here
  }

  newsletterMessage.textContent = `Thank you! Deals will be sent to ${email}.`;
  newsletterForm.reset(); // empty the form
});


// ---------------------------------------------------------
// STEP 8: Show a number as Naira, e.g. 85000 -> "₦85,000"
// ---------------------------------------------------------
function formatPrice(amount) {
  // toLocaleString() adds the commas
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString
  const amountWithCommas = amount.toLocaleString();
  return "₦" + amountWithCommas;
}


// ---------------------------------------------------------
// STEP 9: Build the 5 star icons for a rating
// ---------------------------------------------------------
// A rating of 4.6 gives 4 full stars and 1 half star.
function createStars(rating) {
  // start with empty text and add one star each time
  let stars = "";

  // the loop runs 5 times: i is 1, 2, 3, 4, 5
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      // full star
      stars += `<i class="fa-solid fa-star"></i>`;
    } else if (rating >= i - 0.5) {
      // half star
      stars += `<i class="fa-solid fa-star-half-stroke"></i>`;
    } else {
      // empty star
      stars += `<i class="fa-regular fa-star"></i>`;
    }
  }

  return stars;
}


// ---------------------------------------------------------
// STEP 10: Build the HTML for ONE product card
// ---------------------------------------------------------
// We use a template literal (text inside backticks). Anything
// inside ${ } is replaced by its value.
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals
function createProductCard(product) {
  // 1. Out of stock products get a label
  let badge = "";

  if (product.stock === 0) {
    badge = `<span class="badge">Out of stock</span>`;
  }

  // 2. Prepare the stars and the price
  const stars = createStars(product.rating);
  const price = formatPrice(product.price);

  // 3. Put everything together
  return `
    <article class="product-card">
      ${badge}
      <a href="product.html?id=${product.id}" class="product-img">
        <img src="${product.image}" alt="${product.name}" />
      </a>
      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <h3 class="product-name">
          <a href="product.html?id=${product.id}">${product.name}</a>
        </h3>
        <div class="rating">
          ${stars}
          <span>(${product.reviews})</span>
        </div>
        <div class="product-footer">
          <p class="price">${price}</p>
          <a href="login.html" class="btn btn-outline btn-sm">Shop now</a>
        </div>
      </div>
    </article>
  `;
}


// ---------------------------------------------------------
// STEP 11: Show the featured products on the page
// ---------------------------------------------------------
const featuredGrid = document.querySelector("#featured-products");

function showFeaturedProducts(products) {
  // 1. filter() keeps only the products where featured is true
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
  const featuredProducts = products.filter((product) => {
    return product.featured === true;
  });

  // 2. map() turns every product into a card (text)
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
  const cards = featuredProducts.map((product) => {
    return createProductCard(product);
  });

  // 3. join("") glues the cards into one piece of text
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/join
  featuredGrid.innerHTML = cards.join("");
}


// ---------------------------------------------------------
// STEP 12: Load the products with fetch()
// ---------------------------------------------------------
// fetch() asks for a file. The answer takes a moment to arrive,
// so we use .then() to say what to do when it is ready.
// It only works with Live Server, not by double-clicking the file.
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
fetch("data/products.json")
  .then((response) => {
    // 1. Was the file found?
    // Read: https://developer.mozilla.org/en-US/docs/Web/API/Response/ok
    if (!response.ok) {
      throw new Error("Could not load products");
    }

    // 2. Turn the answer into a JavaScript array
    return response.json();
  })
  .then((products) => {
    // 3. Use the products
    showFeaturedProducts(products);
  })
  .catch((error) => {
    // 4. This runs if anything above went wrong
    // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch
    console.log(error);
    featuredGrid.innerHTML = `<p class="results-text">Could not load products.</p>`;
  });

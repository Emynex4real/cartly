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
// HOW TO USE THIS FILE
//   Each step tells you WHAT to build. Write your code under
//   the step's comments. Build the steps in order and test each
//   one in the browser (F12 -> Console shows your errors) before
//   the next.
// =========================================================


// ---------------------------------------------------------
// STEP 1: Mobile menu (the hamburger button)
// ---------------------------------------------------------
// 1. Store these in variables with querySelector():
//    the .nav-toggle button, the <i> icon inside it, and the .mobile-menu
// 2. Add a "click" listener to the button.
// 3. Inside the listener, toggle the class "show-menu" on the mobile menu.
// 4. Also toggle "fa-bars" and "fa-xmark" on the icon, so it turns into an X.
//
// Test: make the browser 900px wide or less and click the button.
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector
// Read: https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Element/classList



// ---------------------------------------------------------
// STEP 2: Show "My Dashboard" if someone is logged in
// ---------------------------------------------------------
// 1. Get "currentUser" from localStorage. It is null if nobody is logged in.
// 2. If it is NOT null, use querySelectorAll() to get every .auth-links box
//    (there is one in the navbar and one in the mobile menu).
// 3. Use forEach() and change each box's innerHTML to a single link:
//    a "My Dashboard" button (icon: fa-solid fa-gauge) that goes to dashboard.html
//
// Test: come back to this step after you build login.js.
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Storage/getItem
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML



// ---------------------------------------------------------
// STEP 3: Put the current year in the footer
// ---------------------------------------------------------
// 1. Make a new Date() and get the year with getFullYear().
// 2. Get the #year element and set its textContent to the year.
//
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getFullYear
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent



// ---------------------------------------------------------
// STEP 4: Check that an email looks correct
// ---------------------------------------------------------
// Write a function called isValidEmail(email) that gives back
// true or false.
// 1. Make a regular expression for "some text @ some text . some text".
//    Search: "javascript validate email regex"
// 2. Return the result of pattern.test(email).
//
// Test: console.log(isValidEmail("ada@mail.com")) should show true,
//       console.log(isValidEmail("ada")) should show false.
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test



// ---------------------------------------------------------
// STEP 5: The newsletter form
// ---------------------------------------------------------
// 1. Store the .newsletter-form, the input inside it and the
//    .newsletter-message in variables.
// 2. Add a "submit" listener to the form.
// 3. Inside it:
//    a. Call event.preventDefault() so the page does not reload.
//    b. Read the input's value and trim() it.
//    c. If the email is NOT valid (use isValidEmail), show
//       "Please enter a valid email address." in the message and stop (return).
//    d. Otherwise show a thank-you message with the email in it
//       and empty the form with reset().
//
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim



// ---------------------------------------------------------
// STEP 6: Show a number as Naira, e.g. 85000 -> "₦85,000"
// ---------------------------------------------------------
// Write a function called formatPrice(amount).
// 1. Use toLocaleString() to add the commas.
// 2. Return "₦" + the amount with commas.
//
// Test: console.log(formatPrice(85000)) should show ₦85,000
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString



// ---------------------------------------------------------
// STEP 7: Build the 5 star icons for a rating
// ---------------------------------------------------------
// Write a function called createStars(rating) that gives back
// the HTML for 5 star icons. A rating of 4.6 gives 4 full stars
// and 1 half star.
// 1. Start with an empty string: let stars = "";
// 2. Use a for loop that runs 5 times (i = 1 to 5).
// 3. Inside the loop:
//    - if rating >= i            add a full star  (fa-solid fa-star)
//    - else if rating >= i - 0.5 add a half star  (fa-solid fa-star-half-stroke)
//    - else                      add an empty star (fa-regular fa-star)
// 4. Return stars.
//
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for



// ---------------------------------------------------------
// STEP 8: Build the HTML for ONE product card
// ---------------------------------------------------------
// Write a function called createProductCard(product) that
// returns the HTML for one card as a template literal (backticks).
// 1. If product.stock is 0, make an "Out of stock" badge. Otherwise
//    the badge is an empty string.
// 2. Get the stars with createStars() and the price with formatPrice().
// 3. Return an <article class="product-card"> with: the badge, the
//    image, the category, the name, the stars with the number of
//    reviews, the price and a "Shop now" link to login.html.
//    Look at design/desktop-home.jpg for the layout.
//
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals



// ---------------------------------------------------------
// STEP 9: Show the featured products on the page
// ---------------------------------------------------------
// 1. Store the #featured-products element in a variable.
// 2. Write a function called showFeaturedProducts(products).
// 3. Inside it:
//    a. Use filter() to keep only products where featured is true.
//    b. Use map() to turn each of them into a card (createProductCard).
//    c. Use join("") to glue the cards together and put the result
//       in the grid's innerHTML.
//
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/join



// ---------------------------------------------------------
// STEP 10: Load the products with fetch()
// ---------------------------------------------------------
// fetch() only works with Live Server, not by double-clicking the file.
// 1. fetch("data/products.json")
// 2. In the first .then(): if response.ok is false, throw an error.
//    Otherwise return response.json().
// 3. In the second .then(): call showFeaturedProducts(products).
// 4. In .catch(): console.log the error and show
//    "Could not load products." in the grid.
//
// Test: you should see 4 featured products.
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Response/ok
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch

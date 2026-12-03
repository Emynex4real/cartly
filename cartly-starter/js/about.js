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

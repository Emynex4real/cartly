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
// STEP 4: Show or clear the red error text under an input
// ---------------------------------------------------------
// Write a function called setError(input, message).
// The error element's id is the input's id + "-error",
// for example "email" and "email-error".
// 1. Find the error element with querySelector(`#${input.id}-error`).
// 2. Set its textContent to the message.
// 3. If the message is "" (no error), remove the class "invalid"
//    from the input. Otherwise add "invalid" (it makes the border red).
//
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Element/classList



// ---------------------------------------------------------
// STEP 5: Check that an email looks correct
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
// STEP 6: Get the form and its inputs
// ---------------------------------------------------------
// Store these in variables: #contact-form, #contact-success,
// #name, #email, #subject and #message.



// ---------------------------------------------------------
// STEP 7: Check the form when it is sent
// ---------------------------------------------------------
// Add a "submit" listener to the form. Inside it:
// 1. Call event.preventDefault() so the page does not reload.
// 2. Make a variable: let isFormValid = true;
// 3. Read the four values (trim() the name, email and message).
// 4. Check each one. If it is wrong, call setError() with a message
//    and set isFormValid to false. If it is right, call setError()
//    with "" to clear the old error.
//    - name:    must not be empty         -> "Please enter your name"
//    - email:   must be valid             -> "Please enter a valid email"
//    - subject: must not be ""            -> "Please choose a subject"
//    - message: at least 10 characters    -> "Message must be at least 10 characters"
// 5. If isFormValid is still true:
//    a. add the class "show" to the success message
//    b. empty the form with reset()
//    c. use setTimeout() to remove "show" again after 4 seconds
//
// Test: send the empty form, then fix one box at a time.
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout



// ---------------------------------------------------------
// STEP 8: The FAQ questions (only one open at a time)
// ---------------------------------------------------------
// 1. Use querySelectorAll() to get every .faq
// 2. Use forEach() on them. For each faq:
//    a. find its .faq-question button
//    b. add a "click" listener to the button. Inside it:
//       - loop over ALL the faqs again and remove "open" from every
//         faq that is NOT this one
//       - toggle "open" on this faq
//
// Test: see design/active-states/desktop-faq-open.jpg
// Read: https://developer.mozilla.org/en-US/docs/Web/API/NodeList/forEach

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
// HOW TO USE THIS FILE
//   Each step tells you WHAT to build. Write your code under
//   the step's comments. Build the steps in order and test each
//   one in the browser (F12 -> Console shows your errors) before
//   the next.
// =========================================================


// ---------------------------------------------------------
// STEP 1: Get the form and its inputs
// ---------------------------------------------------------
// Store these in variables: #signup-form, #signup-message,
// #name, #email and #password.



// ---------------------------------------------------------
// STEP 2: Show a red message above the form
// ---------------------------------------------------------
// Write a function called showMessage(text).
// 1. Put the text in the message element (textContent).
// 2. Add the class "show" to it so it becomes visible.
//
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Element/classList



// ---------------------------------------------------------
// STEP 3: Read all the users from localStorage
// ---------------------------------------------------------
// localStorage can only keep TEXT. The users are saved as text
// under the key "users".
// Write a function called getUsers() that gives back an array.
// 1. Get the text with localStorage.getItem("users").
// 2. If it is null (nothing saved yet), return an empty array [].
// 3. Otherwise turn the text into an array with JSON.parse() and return it.
//
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse



// ---------------------------------------------------------
// STEP 4: Create the account when the form is sent
// ---------------------------------------------------------
// Add a "submit" listener to the form. Inside it:
// 1. Call event.preventDefault() so the page does not reload.
// 2. Read the name, email and password. trim() the name and email,
//    and save the email in small letters with toLowerCase().
// 3. If any box is empty -> showMessage("Please fill in all the boxes.")
//    and stop (return).
// 4. If the password is shorter than 6 characters ->
//    showMessage("Password must be at least 6 characters.") and stop.
// 5. Get the users with getUsers(). Use find() to look for a user
//    with the same email. If one is found ->
//    showMessage("An account with this email already exists.") and stop.
// 6. Make a new user object { name, email, password } and push() it
//    into the users array.
// 7. Save the array with localStorage.setItem("users", JSON.stringify(users)).
// 8. Go to the log in page with window.location.href = "login.html".
//
// Test: sign up, then open DevTools -> Application -> Local Storage
//       and look at "users". Then try the same email again.
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Window/location

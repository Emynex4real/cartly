// =========================================================
// LOGIN.JS - used by login.html
// =========================================================
// WHAT THIS FILE DOES
//   - checks the email and password against the saved users
//   - logs the user in and opens the dashboard
//
// YOUR HTML NEEDS
//   #login-form, #login-message, #email, #password
//
// HOW TO USE THIS FILE
//   Build signup.js first, so that you have accounts to log in with.
//   Each step tells you WHAT to build. Write your code under
//   the step's comments and test each step before the next.
// =========================================================


// ---------------------------------------------------------
// STEP 1: Get the form and its inputs
// ---------------------------------------------------------
// Store these in variables: #login-form, #login-message,
// #email and #password.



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
// STEP 4: Log in when the form is sent
// ---------------------------------------------------------
// Add a "submit" listener to the form. Inside it:
// 1. Call event.preventDefault() so the page does not reload.
// 2. Read the email (trim() and toLowerCase()) and the password.
// 3. If a box is empty -> showMessage("Please enter your email and password.")
//    and stop (return).
// 4. Get the users with getUsers(). Use find() to look for a user
//    with this email AND this password (use &&).
// 5. If nobody matched -> showMessage("Incorrect email or password.") and stop.
// 6. Save the user you found:
//    localStorage.setItem("currentUser", JSON.stringify(matchingUser))
// 7. Go to the dashboard with window.location.href = "dashboard.html".
//
// Test: try a wrong password, then the right one.
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Window/location

// =========================================================
// PROFILE.JS - used by profile.html
// =========================================================
// WHAT THIS FILE DOES
//   - protects the page, shows the user's name, sidebar, log out
//   - shows the user's details
//   - saves new personal information
//   - changes the password
//   - deletes the account
//
// YOUR HTML NEEDS
//   .sidebar, .menu-btn, .sidebar-close, .overlay, .logout-btn,
//   .user-name, .user-initials, .cart-count, .wishlist-count,
//   #profile-email, #profile-phone, #profile-address, #profile-joined,
//   #info-form, #info-alert, #fullName, #email, #phone, #address,
//   #password-form, #password-alert, #currentPassword, #newPassword,
//   #confirmNewPassword, #delete-account, and an error element for
//   each input that is checked (#fullName-error and so on)
//
// Build the steps in order and test each one before the next.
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
// STEP 3: Save all the users to localStorage
// ---------------------------------------------------------
function saveUsers(users) {
  // 1. JSON.stringify() turns the array into text
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify
  const usersAsText = JSON.stringify(users);

  // 2. Save the text under the key "users"
  localStorage.setItem("users", usersAsText);
}


// ---------------------------------------------------------
// STEP 4: Save changes made to the logged-in user
// ---------------------------------------------------------
function saveCurrentUser(updatedUser) {
  // 1. Get every user
  const users = getUsers();

  // 2. map() builds a new array. We swap the old copy of this
  //    user for the new one and keep everybody else the same.
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
  const newUsers = users.map((user) => {
    if (user.id === updatedUser.id) {
      return updatedUser;
    }
    return user;
  });

  // 3. Save the new array
  saveUsers(newUsers);
}


// ---------------------------------------------------------
// STEP 5: Log the user out
// ---------------------------------------------------------
function logout() {
  // 1. Forget who is logged in
  localStorage.removeItem("currentUserId");

  // 2. Go to the login page
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Window/location
  window.location.href = "login.html";
}


// ---------------------------------------------------------
// STEP 6: Count the items in the cart
// ---------------------------------------------------------
// The cart looks like this: [ { id: 1, qty: 2 }, { id: 7, qty: 1 } ]
// For that cart the answer is 3.
function getCartCount(user) {
  // reduce() goes through the array and keeps a running total.
  // The 0 at the end is where the total starts.
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce
  const cartCount = user.cart.reduce((total, item) => {
    return total + item.qty;
  }, 0);

  return cartCount;
}


// ---------------------------------------------------------
// STEP 7: Update the red numbers on the cart and heart icons
// ---------------------------------------------------------
function updateBadges() {
  const user = getCurrentUser();

  // stop here if nobody is logged in
  if (!user) {
    return;
  }

  // 1. Cart number
  const cartCount = getCartCount(user);
  const cartBadges = document.querySelectorAll(".cart-count");

  cartBadges.forEach((badge) => {
    badge.textContent = cartCount;
  });

  // 2. Wishlist number
  const wishlistCount = user.wishlist.length;
  const wishlistBadges = document.querySelectorAll(".wishlist-count");

  wishlistBadges.forEach((badge) => {
    badge.textContent = wishlistCount;
  });
}


// ---------------------------------------------------------
// STEP 8: Protect the page
// ---------------------------------------------------------
// Only logged-in users may see this page.
const currentUser = getCurrentUser();

if (!currentUser) {
  window.location.href = "login.html";
}


// ---------------------------------------------------------
// STEP 9: Get the user's initials, e.g. "Ada Obi" -> "AO"
// ---------------------------------------------------------
function getInitials(fullName) {
  // 1. split(" ") cuts the name at every space: ["Ada", "Obi"]
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
  const names = fullName.split(" ");

  // 2. Take the first letter of each name: ["A", "O"]
  const firstLetters = names.map((name) => {
    return name.charAt(0);
  });

  // 3. join("") glues the letters together: "AO"
  const allLetters = firstLetters.join("");

  // 4. Keep only 2 letters and make them capitals
  const twoLetters = allLetters.slice(0, 2);
  return twoLetters.toUpperCase();
}


// ---------------------------------------------------------
// STEP 10: Show the user's name and initials, and the badges
// ---------------------------------------------------------
if (currentUser) {
  const nameElements = document.querySelectorAll(".user-name");

  nameElements.forEach((element) => {
    element.textContent = currentUser.fullName;
  });

  const initials = getInitials(currentUser.fullName);
  const initialsElements = document.querySelectorAll(".user-initials");

  initialsElements.forEach((element) => {
    element.textContent = initials;
  });

  updateBadges();
}


// ---------------------------------------------------------
// STEP 11: Open and close the sidebar (on small screens)
// ---------------------------------------------------------
const sidebar = document.querySelector(".sidebar");
const menuButton = document.querySelector(".menu-btn");
const sidebarCloseButton = document.querySelector(".sidebar-close");
const overlay = document.querySelector(".overlay");

// the menu button opens the sidebar
menuButton.addEventListener("click", () => {
  sidebar.classList.add("show-sidebar");
});

// the X button closes it
sidebarCloseButton.addEventListener("click", () => {
  sidebar.classList.remove("show-sidebar");
});

// clicking the dark background closes it too
overlay.addEventListener("click", () => {
  sidebar.classList.remove("show-sidebar");
});


// ---------------------------------------------------------
// STEP 12: The log out button
// ---------------------------------------------------------
const logoutButton = document.querySelector(".logout-btn");

logoutButton.addEventListener("click", () => {
  // confirm() shows OK / Cancel. It gives back true for OK.
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Window/confirm
  const isSure = confirm("Are you sure you want to log out?");

  if (isSure) {
    logout();
  }
});


// ---------------------------------------------------------
// STEP 13: Make a saved date easy to read
// ---------------------------------------------------------
// "2026-11-09T10:00:00.000Z" -> "9 Nov 2026"
function formatDate(dateText) {
  const date = new Date(dateText);

  // "en-GB" puts the day first. The options choose what to show.
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toLocaleDateString
  const readableDate = date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return readableDate;
}


// ---------------------------------------------------------
// STEP 14: Show or clear the red error text under an input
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
// STEP 15: Get the forms and inputs
// ---------------------------------------------------------
const infoForm = document.querySelector("#info-form");
const infoAlert = document.querySelector("#info-alert");
const passwordForm = document.querySelector("#password-form");
const passwordAlert = document.querySelector("#password-alert");

const fullNameInput = document.querySelector("#fullName");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const addressInput = document.querySelector("#address");

const currentPasswordInput = document.querySelector("#currentPassword");
const newPasswordInput = document.querySelector("#newPassword");
const confirmNewPasswordInput = document.querySelector("#confirmNewPassword");


// ---------------------------------------------------------
// STEP 16: Fill the page with the user's details
// ---------------------------------------------------------
function showProfile() {
  const user = getCurrentUser();

  // 1. Phone and address may be empty, so prepare other words
  let phoneText = user.phone;

  if (phoneText === "") {
    phoneText = "No phone number yet";
  }

  let addressText = user.address;

  if (addressText === "") {
    addressText = "No address yet";
  }

  // 2. The profile card
  const profileEmail = document.querySelector("#profile-email");
  const profilePhone = document.querySelector("#profile-phone");
  const profileAddress = document.querySelector("#profile-address");
  const profileJoined = document.querySelector("#profile-joined");

  profileEmail.textContent = user.email;
  profilePhone.textContent = phoneText;
  profileAddress.textContent = addressText;
  profileJoined.textContent = `Joined ${formatDate(user.createdAt)}`;

  // 3. The name and initials (they appear more than once)
  const nameElements = document.querySelectorAll(".user-name");

  nameElements.forEach((element) => {
    element.textContent = user.fullName;
  });

  const initials = getInitials(user.fullName);
  const initialsElements = document.querySelectorAll(".user-initials");

  initialsElements.forEach((element) => {
    element.textContent = initials;
  });

  // 4. Put the saved details inside the form inputs
  fullNameInput.value = user.fullName;
  emailInput.value = user.email;
  phoneInput.value = user.phone;
  addressInput.value = user.address;
}


// ---------------------------------------------------------
// STEP 17: Save the personal information
// ---------------------------------------------------------
infoForm.addEventListener("submit", (event) => {
  // stop the page from reloading
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault
  event.preventDefault();

  infoAlert.classList.remove("show"); // hide the old message

  const fullName = fullNameInput.value.trim();
  const phone = phoneInput.value.trim();
  let isFormValid = true;

  // 1. Check the name
  if (fullName.length < 3) {
    setError(fullNameInput, "Please enter your full name");
    isFormValid = false;
  } else {
    setError(fullNameInput, "");
  }

  // 2. The phone is optional, but if typed it must be 11 digits
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replaceAll
  const digits = phone.replaceAll(" ", ""); // remove the spaces

  // isNaN means "is Not a Number"
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/isNaN
  if (phone !== "" && (digits.length !== 11 || isNaN(digits))) {
    setError(phoneInput, "Enter an 11-digit phone number");
    isFormValid = false;
  } else {
    setError(phoneInput, "");
  }

  if (!isFormValid) {
    return;
  }

  // 3. Change the user and save
  const user = getCurrentUser();
  user.fullName = fullName;
  user.phone = phone;
  user.address = addressInput.value.trim();
  saveCurrentUser(user);

  // 4. Update the page and show the success message
  showProfile();
  infoAlert.classList.add("show");
});


// ---------------------------------------------------------
// STEP 18: Change the password
// ---------------------------------------------------------
passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  passwordAlert.className = "alert"; // hide the old message

  const user = getCurrentUser();
  const currentPassword = currentPasswordInput.value;
  const newPassword = newPasswordInput.value;
  const confirmPassword = confirmNewPasswordInput.value;
  let isFormValid = true;

  // 1. The current password must be correct
  if (currentPassword !== user.password) {
    setError(currentPasswordInput, "Current password is not correct");
    isFormValid = false;
  } else {
    setError(currentPasswordInput, "");
  }

  // 2. The new password needs at least 6 characters
  if (newPassword.length < 6) {
    setError(newPasswordInput, "Password must be at least 6 characters");
    isFormValid = false;
  } else {
    setError(newPasswordInput, "");
  }

  // 3. Both new passwords must be the same
  if (confirmPassword !== newPassword || confirmPassword === "") {
    setError(confirmNewPasswordInput, "Passwords do not match");
    isFormValid = false;
  } else {
    setError(confirmNewPasswordInput, "");
  }

  if (!isFormValid) {
    return;
  }

  // 4. Save the new password and empty the form
  user.password = newPassword;
  saveCurrentUser(user);
  passwordForm.reset();

  passwordAlert.textContent = "Your password has been changed.";
  passwordAlert.className = "alert alert-success show";
});


// ---------------------------------------------------------
// STEP 19: Delete the account
// ---------------------------------------------------------
const deleteButton = document.querySelector("#delete-account");

deleteButton.addEventListener("click", () => {
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Window/confirm
  const isSure = confirm("This will delete your account, cart and orders. Continue?");

  if (!isSure) {
    return;
  }

  const user = getCurrentUser();
  const users = getUsers();

  // keep every user EXCEPT this one
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
  const remainingUsers = users.filter((item) => {
    return item.id !== user.id;
  });

  saveUsers(remainingUsers);
  logout();
});


// ---------------------------------------------------------
// STEP 20: Start the page
// ---------------------------------------------------------
if (currentUser) {
  showProfile();
}

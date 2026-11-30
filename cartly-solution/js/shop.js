// =========================================================
// SHOP.JS - used by shop.html
// =========================================================
// WHAT THIS FILE DOES
//   - protects the page, shows the user's name, sidebar, log out
//   - shows all the products
//   - search, category buttons and sorting
//   - add to cart and wishlist buttons
//
// YOUR HTML NEEDS
//   .sidebar, .menu-btn, .sidebar-close, .overlay, .logout-btn,
//   .user-name, .user-initials, .cart-count, .wishlist-count,
//   #search, #sort (values: price-low, price-high, name, rating),
//   #category-buttons, #results-text, #products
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
// STEP 13: Show a number as Naira, e.g. 85000 -> "₦85,000"
// ---------------------------------------------------------
function formatPrice(amount) {
  // toLocaleString() adds the commas
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString
  const amountWithCommas = amount.toLocaleString();
  return "₦" + amountWithCommas;
}


// ---------------------------------------------------------
// STEP 14: Make the first letter a capital
// ---------------------------------------------------------
// "electronics" -> "Electronics"
function capitalize(text) {
  // 1. Take the first letter and make it a capital
  const firstLetter = text.charAt(0).toUpperCase();

  // 2. slice(1) takes everything after the first letter
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice
  const otherLetters = text.slice(1);

  // 3. Join them back together
  return firstLetter + otherLetters;
}


// ---------------------------------------------------------
// STEP 15: Build the 5 star icons for a rating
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
// STEP 16: Build the HTML for ONE product card
// ---------------------------------------------------------
// We use a template literal (text inside backticks). Anything
// inside ${ } is replaced by its value.
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals
function createProductCard(product) {
  // 1. Is this product already in the user's wishlist?
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes
  const user = getCurrentUser();
  const isInWishlist = user.wishlist.includes(product.id);

  // 2. Choose how the heart should look
  let heartClass = "";
  let heartIcon = "fa-regular fa-heart"; // empty heart

  if (isInWishlist) {
    heartClass = "active";
    heartIcon = "fa-solid fa-heart"; // filled heart
  }

  // 3. Out of stock products get a label and a disabled button
  let badge = "";
  let disabled = "";

  if (product.stock === 0) {
    badge = `<span class="badge">Out of stock</span>`;
    disabled = "disabled";
  }

  // 4. Prepare the stars and the price
  const stars = createStars(product.rating);
  const price = formatPrice(product.price);

  // 5. Put everything together.
  //    data-id remembers which product each button belongs to.
  return `
    <article class="product-card">
      ${badge}
      <button class="wishlist-btn ${heartClass}" data-id="${product.id}" aria-label="Add to wishlist">
        <i class="${heartIcon}"></i>
      </button>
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
          <button class="add-cart-btn" data-id="${product.id}" aria-label="Add to cart" ${disabled}>
            <i class="fa-solid fa-cart-shopping"></i>
          </button>
        </div>
      </div>
    </article>
  `;
}


// ---------------------------------------------------------
// STEP 17: Show a small pop-up message for 2 seconds
// ---------------------------------------------------------
// remembers the timer, so that we can cancel it
let toastTimer;

function showToast(message) {
  // 1. Look for the pop-up box on the page
  let toast = document.querySelector(".toast");

  // 2. The first time, it does not exist yet, so we create it
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }

  // 3. Put the message inside and show the box
  toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${message}`;
  toast.classList.add("show");

  // 4. Cancel the old timer, then hide the box after 2000 milliseconds
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}


// ---------------------------------------------------------
// STEP 18: Add a product to the cart
// ---------------------------------------------------------
function addToCart(productId, quantityToAdd) {
  const user = getCurrentUser();

  // 1. Is this product already in the cart?
  const cartItem = user.cart.find((item) => {
    return item.id === productId;
  });

  // 2. Yes: increase its quantity. No: push() a new item.
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push
  if (cartItem) {
    cartItem.qty = cartItem.qty + quantityToAdd;
  } else {
    const newItem = { id: productId, qty: quantityToAdd };
    user.cart.push(newItem);
  }

  // 3. Save, update the red numbers and tell the user
  saveCurrentUser(user);
  updateBadges();
  showToast("Added to cart");
}


// ---------------------------------------------------------
// STEP 19: Add or remove a product from the wishlist
// ---------------------------------------------------------
// Gives back true if the product is now saved, false if not.
function toggleWishlist(productId) {
  const user = getCurrentUser();
  const isAlreadySaved = user.wishlist.includes(productId);

  if (isAlreadySaved) {
    // filter() keeps every id EXCEPT this one
    // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
    user.wishlist = user.wishlist.filter((id) => {
      return id !== productId;
    });
    showToast("Removed from wishlist");
  } else {
    user.wishlist.push(productId);
    showToast("Added to wishlist");
  }

  saveCurrentUser(user);
  updateBadges();

  // it was saved before, so now it is not (and the other way round)
  return !isAlreadySaved;
}


// ---------------------------------------------------------
// STEP 20: Change how a heart button looks after a click
// ---------------------------------------------------------
function updateHeartButton(heartButton, isSaved) {
  if (isSaved) {
    heartButton.classList.add("active");
    heartButton.innerHTML = `<i class="fa-solid fa-heart"></i>`;
  } else {
    heartButton.classList.remove("active");
    heartButton.innerHTML = `<i class="fa-regular fa-heart"></i>`;
  }
}


// ---------------------------------------------------------
// STEP 21: Get the elements and remember the user's choices
// ---------------------------------------------------------
const searchInput = document.querySelector("#search");
const sortSelect = document.querySelector("#sort");
const categoryBox = document.querySelector("#category-buttons");
const resultsText = document.querySelector("#results-text");
const productsGrid = document.querySelector("#products");

// "let" because these values change later
let allProducts = []; // filled after fetch()
let activeCategory = "all"; // the green category button


// ---------------------------------------------------------
// STEP 22: Build the category buttons from the data
// ---------------------------------------------------------
function showCategoryButtons() {
  // 1. Start with "all", then add each category once
  const categories = ["all"];

  allProducts.forEach((product) => {
    if (!categories.includes(product.category)) {
      categories.push(product.category);
    }
  });

  // 2. Build one button for each category
  const buttons = categories.map((category) => {
    let activeClass = "";

    if (category === activeCategory) {
      activeClass = "active";
    }

    const label = capitalize(category);

    return `
      <button class="category-btn ${activeClass}" data-category="${category}">
        ${label}
      </button>`;
  });

  categoryBox.innerHTML = buttons.join("");
}


// ---------------------------------------------------------
// STEP 23: Filter, sort and show the products
// ---------------------------------------------------------
function showProducts() {
  // 1. Read the search box and the sort dropdown
  const searchText = searchInput.value.trim().toLowerCase();
  const sortBy = sortSelect.value;

  // 2. Keep the products in the chosen category
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
  const categoryResults = allProducts.filter((product) => {
    if (activeCategory === "all") {
      return true; // keep everything
    }
    return product.category === activeCategory;
  });

  // 3. From those, keep the names that contain the search text
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes
  const results = categoryResults.filter((product) => {
    const productName = product.name.toLowerCase();
    return productName.includes(searchText);
  });

  // 4. Sort them. "results" is a new array, so allProducts does not change.
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
  if (sortBy === "price-low") {
    results.sort((a, b) => {
      return a.price - b.price;
    });
  } else if (sortBy === "price-high") {
    results.sort((a, b) => {
      return b.price - a.price;
    });
  } else if (sortBy === "name") {
    // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/localeCompare
    results.sort((a, b) => {
      return a.name.localeCompare(b.name);
    });
  } else if (sortBy === "rating") {
    results.sort((a, b) => {
      return b.rating - a.rating;
    });
  }

  // 5. Say how many we found
  resultsText.textContent = `Showing ${results.length} of ${allProducts.length} products`;

  // 6. Nothing found: show a message and stop
  if (results.length === 0) {
    productsGrid.innerHTML = `
      <div class="card empty-state" style="grid-column: 1 / -1">
        <i class="fa-solid fa-magnifying-glass"></i>
        <h3>No products found</h3>
        <p>Try a different search word or category.</p>
      </div>`;
    return;
  }

  // 7. Show the cards
  const cards = results.map((product) => {
    return createProductCard(product);
  });

  productsGrid.innerHTML = cards.join("");
}


// ---------------------------------------------------------
// STEP 24: React to searching, sorting and category clicks
// ---------------------------------------------------------
// "input" happens on every key press, "change" when a new option is picked
searchInput.addEventListener("input", () => {
  showProducts();
});

sortSelect.addEventListener("change", () => {
  showProducts();
});

categoryBox.addEventListener("click", (event) => {
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Element/closest
  const button = event.target.closest(".category-btn");

  // the click was not on a button
  if (!button) {
    return;
  }

  // Read: https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset
  activeCategory = button.dataset.category;
  showCategoryButtons(); // redraw so the right button is green
  showProducts();
});


// ---------------------------------------------------------
// STEP 25: Make the cart and heart buttons work
// ---------------------------------------------------------
// The cards are created by JavaScript, so we listen on the whole
// grid and then check which button was clicked.
productsGrid.addEventListener("click", (event) => {
  const cartButton = event.target.closest(".add-cart-btn");
  const heartButton = event.target.closest(".wishlist-btn");

  if (cartButton) {
    // dataset.id is text, so we turn it into a number
    const productId = Number(cartButton.dataset.id);
    addToCart(productId, 1);
  }

  if (heartButton) {
    const productId = Number(heartButton.dataset.id);
    const isSaved = toggleWishlist(productId);
    updateHeartButton(heartButton, isSaved);
  }
});


// ---------------------------------------------------------
// STEP 26: Read the category from the page address
// ---------------------------------------------------------
// A link like shop.html?category=fashion should open on Fashion.
// Read: https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams
function readCategoryFromAddress() {
  const params = new URLSearchParams(window.location.search);
  const category = params.get("category"); // null if there is none

  if (category) {
    activeCategory = category;
  }
}


// ---------------------------------------------------------
// STEP 27: Load the products and start the page
// ---------------------------------------------------------
if (currentUser) {
  productsGrid.innerHTML = `<p class="results-text">Loading products...</p>`;

  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
  fetch("data/products.json")
    .then((response) => {
      // was the file found?
      if (!response.ok) {
        throw new Error("Could not load products");
      }
      // turn the answer into a JavaScript array
      return response.json();
    })
    .then((products) => {
      allProducts = products;
      readCategoryFromAddress();
      showCategoryButtons();
      showProducts();
    })
    .catch((error) => {
      // runs if anything above went wrong
      console.log(error);
      productsGrid.innerHTML = `<p class="results-text">Could not load products.</p>`;
    });
}

// =========================================================
// PRODUCT.JS - used by product.html, e.g. product.html?id=7
// =========================================================
// WHAT THIS FILE DOES
//   - protects the page, shows the user's name, sidebar, log out
//   - shows ONE product, chosen by the id in the page address
//   - quantity buttons, add to cart, save to wishlist
//   - shows related products
//
// YOUR HTML NEEDS
//   .sidebar, .menu-btn, .sidebar-close, .overlay, .logout-btn,
//   .user-name, .user-initials, .cart-count, .wishlist-count,
//   #product-details, #related-section, #related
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
// STEP 14: Build the 5 star icons for a rating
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
// STEP 15: Build the HTML for ONE product card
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
// STEP 16: Show a small pop-up message for 2 seconds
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
// STEP 17: Add a product to the cart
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
// STEP 18: Add or remove a product from the wishlist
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
// STEP 19: Change how a heart button looks after a click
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
// STEP 20: Get the elements and set the starting quantity
// ---------------------------------------------------------
const detailsBox = document.querySelector("#product-details");
const relatedGrid = document.querySelector("#related");

let quantity = 1; // how many the user wants to buy


// ---------------------------------------------------------
// STEP 21: Read the product id from the page address
// ---------------------------------------------------------
// For product.html?id=7 the answer is the number 7.
// Read: https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams
function getIdFromAddress() {
  const params = new URLSearchParams(window.location.search);
  const idText = params.get("id");
  return Number(idText);
}


// ---------------------------------------------------------
// STEP 22: Show a message when the product does not exist
// ---------------------------------------------------------
function showNotFound() {
  detailsBox.innerHTML = `
    <div class="card empty-state">
      <i class="fa-solid fa-circle-exclamation"></i>
      <h3>Product not found</h3>
      <p>This product does not exist or has been removed.</p>
      <a href="shop.html" class="btn btn-sm">Back to shop</a>
    </div>`;

  // remove the "You may also like" section
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Element/remove
  const relatedSection = document.querySelector("#related-section");
  relatedSection.remove();
}


// ---------------------------------------------------------
// STEP 23: Build the product details on the page
// ---------------------------------------------------------
function showDetails(product) {
  // 1. Stock message: different when the product is sold out
  let stockClass = "in";
  let stockIcon = "fa-circle-check";
  let stockMessage = `In stock (${product.stock} left)`;
  let disabled = "";

  if (product.stock === 0) {
    stockClass = "out";
    stockIcon = "fa-circle-xmark";
    stockMessage = "Out of stock";
    disabled = "disabled";
  }

  // 2. Wishlist button: different when already saved
  const user = getCurrentUser();
  const isSaved = user.wishlist.includes(product.id);

  let heartIcon = "fa-regular fa-heart";
  let heartText = "Save";

  if (isSaved) {
    heartIcon = "fa-solid fa-heart";
    heartText = "Saved";
  }

  // 3. Prepare the stars and the price
  const stars = createStars(product.rating);
  const price = formatPrice(product.price);

  // 4. Put it all on the page
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML
  detailsBox.innerHTML = `
    <div class="card product-details">
      <div class="details-img">
        <img src="${product.image}" alt="${product.name}" />
      </div>

      <div class="details-info">
        <p class="product-category">${product.category}</p>
        <h2>${product.name}</h2>
        <div class="rating">
          ${stars}
          <span>${product.rating} (${product.reviews} reviews)</span>
        </div>
        <p class="details-price">${price}</p>
        <p class="details-desc">${product.description}</p>

        <p class="stock ${stockClass}">
          <i class="fa-solid ${stockIcon}"></i>
          ${stockMessage}
        </p>

        <div class="details-actions">
          <div class="qty-control">
            <button id="minus" aria-label="Decrease quantity"><i class="fa-solid fa-minus"></i></button>
            <span id="qty">1</span>
            <button id="plus" aria-label="Increase quantity"><i class="fa-solid fa-plus"></i></button>
          </div>

          <button class="btn" id="add-btn" ${disabled}>
            <i class="fa-solid fa-cart-shopping"></i> Add to cart
          </button>

          <button class="btn btn-outline" id="wish-btn">
            <i class="${heartIcon}"></i>
            <span>${heartText}</span>
          </button>
        </div>

        <ul class="perks">
          <li><i class="fa-solid fa-truck-fast"></i> Free delivery on orders above ₦50,000</li>
          <li><i class="fa-solid fa-rotate-left"></i> 7-day easy returns</li>
          <li><i class="fa-solid fa-shield-halved"></i> 100% original product</li>
        </ul>
      </div>
    </div>`;
}


// ---------------------------------------------------------
// STEP 24: Show the quantity and block impossible values
// ---------------------------------------------------------
function updateQuantity(product) {
  const quantityText = document.querySelector("#qty");
  const minusButton = document.querySelector("#minus");
  const plusButton = document.querySelector("#plus");

  quantityText.textContent = quantity;

  // disabled = true switches a button off
  minusButton.disabled = quantity <= 1; // can't go below 1
  plusButton.disabled = quantity >= product.stock; // can't go above the stock
}


// ---------------------------------------------------------
// STEP 25: Make the buttons work
// ---------------------------------------------------------
// Call this AFTER showDetails(), because the buttons must exist first.
function setupButtons(product) {
  const minusButton = document.querySelector("#minus");
  const plusButton = document.querySelector("#plus");
  const addButton = document.querySelector("#add-btn");
  const wishButton = document.querySelector("#wish-btn");

  // 1. Minus
  minusButton.addEventListener("click", () => {
    quantity--;
    updateQuantity(product);
  });

  // 2. Plus
  plusButton.addEventListener("click", () => {
    quantity++;
    updateQuantity(product);
  });

  // 3. Add to cart, then start again from 1
  addButton.addEventListener("click", () => {
    addToCart(product.id, quantity);
    quantity = 1;
    updateQuantity(product);
  });

  // 4. Save / Saved
  wishButton.addEventListener("click", () => {
    const isSaved = toggleWishlist(product.id);

    if (isSaved) {
      wishButton.innerHTML = `<i class="fa-solid fa-heart"></i> <span>Saved</span>`;
    } else {
      wishButton.innerHTML = `<i class="fa-regular fa-heart"></i> <span>Save</span>`;
    }
  });

  updateQuantity(product);
}


// ---------------------------------------------------------
// STEP 26: Show related products
// ---------------------------------------------------------
// Up to 4 products from the same category, but not this one.
function showRelated(products, product) {
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
  const sameCategory = products.filter((item) => {
    return item.category === product.category && item.id !== product.id;
  });

  const relatedProducts = sameCategory.slice(0, 4);

  const cards = relatedProducts.map((item) => {
    return createProductCard(item);
  });

  relatedGrid.innerHTML = cards.join("");
}


// ---------------------------------------------------------
// STEP 27: Make the cart and heart buttons on the cards work
// ---------------------------------------------------------
// The cards are created by JavaScript, so we listen on the whole
// grid and then check which button was clicked.
relatedGrid.addEventListener("click", (event) => {
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Element/closest
  const cartButton = event.target.closest(".add-cart-btn");
  const heartButton = event.target.closest(".wishlist-btn");

  if (cartButton) {
    // Read: https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset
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
// STEP 28: Put the page together
// ---------------------------------------------------------
function showProductPage(products) {
  // 1. Find the product with the id from the address
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find
  const id = getIdFromAddress();

  const product = products.find((item) => {
    return item.id === id;
  });

  // 2. No such product
  if (!product) {
    showNotFound();
    return;
  }

  // 3. Change the title on the browser tab
  document.title = `${product.name} | Cartly`;

  // 4. Show everything
  showDetails(product);
  setupButtons(product);
  showRelated(products, product);
}


// ---------------------------------------------------------
// STEP 29: Load the products and start the page
// ---------------------------------------------------------
if (currentUser) {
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
      showProductPage(products);
    })
    .catch((error) => {
      // runs if anything above went wrong
      console.log(error);
      detailsBox.innerHTML = `<p class="results-text">Could not load products.</p>`;
    });
}

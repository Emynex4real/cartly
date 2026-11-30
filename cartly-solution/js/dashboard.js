// =========================================================
// DASHBOARD.JS - used by dashboard.html (the Overview page)
// =========================================================
// WHAT THIS FILE DOES
//   - protects the page, shows the user's name, sidebar, log out
//   - shows the welcome banner and the 4 number cards
//   - shows the 3 newest orders
//   - shows the top rated and popular products
//
// YOUR HTML NEEDS
//   .sidebar, .menu-btn, .sidebar-close, .overlay, .logout-btn,
//   .user-name, .user-initials, .cart-count, .wishlist-count,
//   #first-name, #today, #stat-orders, #stat-spent, #stat-cart,
//   #stat-wishlist, #recent-orders, #top-rated, #popular
//
// Build signup.js and login.js first. Then build the steps below
// in order and test each one before the next.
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
// STEP 15: Make a saved date easy to read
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
// STEP 16: The welcome banner
// ---------------------------------------------------------
function showWelcome() {
  const user = getCurrentUser();

  // 1. First name only: "Ada Obi" -> ["Ada", "Obi"] -> "Ada"
  const names = user.fullName.split(" ");
  const firstName = names[0];

  const firstNameText = document.querySelector("#first-name");
  firstNameText.textContent = firstName;

  // 2. Today's date, e.g. "Monday 9 November 2026"
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toLocaleDateString
  const today = new Date();
  const todayInWords = today.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const todayText = document.querySelector("#today");
  todayText.textContent = todayInWords;
}


// ---------------------------------------------------------
// STEP 17: The 4 number cards
// ---------------------------------------------------------
function showStats() {
  const user = getCurrentUser();

  // 1. Cancelled orders do not count as money spent
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
  const paidOrders = user.orders.filter((order) => {
    return order.status !== "cancelled";
  });

  // 2. Add up the totals of the other orders
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce
  const totalSpent = paidOrders.reduce((total, order) => {
    return total + order.total;
  }, 0);

  // 3. Find the 4 places on the page
  const ordersStat = document.querySelector("#stat-orders");
  const spentStat = document.querySelector("#stat-spent");
  const cartStat = document.querySelector("#stat-cart");
  const wishlistStat = document.querySelector("#stat-wishlist");

  // 4. Put the numbers in
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent
  ordersStat.textContent = user.orders.length;
  spentStat.textContent = formatPrice(totalSpent);
  cartStat.textContent = getCartCount(user);
  wishlistStat.textContent = user.wishlist.length;
}


// ---------------------------------------------------------
// STEP 18: The table of recent orders
// ---------------------------------------------------------
// First build ONE row of the table
function createOrderRow(order) {
  const date = formatDate(order.date);
  const total = formatPrice(order.total);
  const status = capitalize(order.status);

  return `
    <tr>
      <td><strong>${order.id}</strong></td>
      <td>${date}</td>
      <td>${total}</td>
      <td><span class="status ${order.status}">${status}</span></td>
    </tr>`;
}

function showRecentOrders() {
  const user = getCurrentUser();
  const recentBox = document.querySelector("#recent-orders");

  // 1. The newest orders are first, so slice(0, 3) gives the newest 3
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice
  const recentOrders = user.orders.slice(0, 3);

  // 2. No orders yet: show a message and stop
  if (recentOrders.length === 0) {
    recentBox.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-box-open"></i>
        <h3>No orders yet</h3>
        <p>When you place an order, it will show up here.</p>
        <a href="shop.html" class="btn btn-sm">Start shopping</a>
      </div>`;
    return;
  }

  // 3. Turn every order into a table row
  const rows = recentOrders.map((order) => {
    return createOrderRow(order);
  });

  // 4. Put the rows inside the table
  recentBox.innerHTML = `
    <div class="table-wrapper">
      <table class="table">
        <thead>
          <tr><th>Order</th><th>Date</th><th>Total</th><th>Status</th></tr>
        </thead>
        <tbody>
          ${rows.join("")}
        </tbody>
      </table>
    </div>`;
}


// ---------------------------------------------------------
// STEP 19: The top rated list
// ---------------------------------------------------------
function showTopRated(products) {
  // 1. Make a copy with slice(), because sort() changes the array it sorts
  const copy = products.slice();

  // 2. Highest rating first
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
  copy.sort((a, b) => {
    return b.rating - a.rating;
  });

  // 3. Keep the first 4
  const topProducts = copy.slice(0, 4);

  // 4. Build one list item for each product
  const items = topProducts.map((product) => {
    const price = formatPrice(product.price);

    return `
      <li>
        <img src="${product.image}" alt="${product.name}" />
        <div>
          <h4><a href="product.html?id=${product.id}">${product.name}</a></h4>
          <p><i class="fa-solid fa-star" style="color: var(--accent)"></i> ${product.rating}</p>
        </div>
        <strong>${price}</strong>
      </li>`;
  });

  // 5. Show the list
  const topRatedList = document.querySelector("#top-rated");
  topRatedList.innerHTML = items.join("");
}


// ---------------------------------------------------------
// STEP 20: Build the 5 star icons for a rating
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
// STEP 21: Build the HTML for ONE product card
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
// STEP 22: Show a small pop-up message for 2 seconds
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
// STEP 23: Add a product to the cart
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
// STEP 24: Add or remove a product from the wishlist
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
// STEP 25: Change how a heart button looks after a click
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
// STEP 26: Show the popular products
// ---------------------------------------------------------
const popularGrid = document.querySelector("#popular");

function showPopular(products) {
  // 1. Keep only products that are in stock
  const inStockProducts = products.filter((product) => {
    return product.stock > 0;
  });

  // 2. Most reviews first (filter gave us a new array, so sorting it is safe)
  inStockProducts.sort((a, b) => {
    return b.reviews - a.reviews;
  });

  // 3. Keep the first 4 and turn them into cards
  const popularProducts = inStockProducts.slice(0, 4);

  const cards = popularProducts.map((product) => {
    return createProductCard(product);
  });

  popularGrid.innerHTML = cards.join("");
}


// ---------------------------------------------------------
// STEP 27: Make the cart and heart buttons work
// ---------------------------------------------------------
// The cards are created by JavaScript, so we listen on the whole
// grid and then check which button was clicked.
popularGrid.addEventListener("click", (event) => {
  // closest() finds the button that was clicked, even if we hit its icon
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Element/closest
  const cartButton = event.target.closest(".add-cart-btn");
  const heartButton = event.target.closest(".wishlist-btn");

  if (cartButton) {
    // dataset.id reads the data-id="..." from the HTML
    // Read: https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset
    const productId = Number(cartButton.dataset.id);
    addToCart(productId, 1);
    showStats(); // the cart number changed
  }

  if (heartButton) {
    const productId = Number(heartButton.dataset.id);
    const isSaved = toggleWishlist(productId);
    updateHeartButton(heartButton, isSaved);
    showStats(); // the wishlist number changed
  }
});


// ---------------------------------------------------------
// STEP 28: Start the page
// ---------------------------------------------------------
if (currentUser) {
  // these parts only need the user, so show them straight away
  showWelcome();
  showStats();
  showRecentOrders();

  // the product lists need products.json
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
      showTopRated(products);
      showPopular(products);
    })
    .catch((error) => {
      // runs if anything above went wrong
      console.log(error);
      popularGrid.innerHTML = `<p class="results-text">Could not load products.</p>`;
    });
}

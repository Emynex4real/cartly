// =========================================================
// CART.JS - used by cart.html
// =========================================================
// WHAT THIS FILE DOES
//   - protects the page, shows the user's name, sidebar, log out
//   - shows the cart, with quantity and remove buttons
//   - works out VAT, delivery and the total
//   - checkout: turns the cart into an order
//
// YOUR HTML NEEDS
//   .sidebar, .menu-btn, .sidebar-close, .overlay, .logout-btn,
//   .user-name, .user-initials, .cart-count, .wishlist-count,
//   #cart-content
//
// Add products to the cart from the Shop page before testing.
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
// STEP 14: Show a small pop-up message for 2 seconds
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
// STEP 15: The shop rules and the page elements
// ---------------------------------------------------------
// Names in CAPITALS are values that never change.
const VAT_RATE = 0.075; // 7.5% VAT
const DELIVERY_FEE = 2500;
const FREE_DELIVERY_FROM = 50000;

const cartContent = document.querySelector("#cart-content");
let products = []; // filled after fetch()


// ---------------------------------------------------------
// STEP 16: Join the cart with the product details
// ---------------------------------------------------------
// The cart only saves { id, qty }. To show it we also need the
// name, price and image from products.json.
function getCartItems() {
  const user = getCurrentUser();

  const cartItems = user.cart.map((cartItem) => {
    // find the product with the same id
    const product = products.find((item) => {
      return item.id === cartItem.id;
    });

    // build a new object with everything we need
    return {
      id: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      stock: product.stock,
      qty: cartItem.qty,
    };
  });

  return cartItems;
}


// ---------------------------------------------------------
// STEP 17: Work out the money
// ---------------------------------------------------------
function getTotals(items) {
  // 1. Subtotal: price x quantity of every item, added together
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce
  const subtotal = items.reduce((total, item) => {
    return total + item.price * item.qty;
  }, 0);

  // 2. VAT, rounded to a whole number
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/round
  const vat = Math.round(subtotal * VAT_RATE);

  // 3. Delivery is free for big orders
  let delivery = DELIVERY_FEE;

  if (subtotal >= FREE_DELIVERY_FROM) {
    delivery = 0;
  }

  // 4. Total
  const total = subtotal + vat + delivery;

  // give back all four numbers together in one object
  return {
    subtotal: subtotal,
    vat: vat,
    delivery: delivery,
    total: total,
  };
}


// ---------------------------------------------------------
// STEP 18: Build the HTML for ONE line of the cart
// ---------------------------------------------------------
function createCartRow(item) {
  // switch off the minus button at 1, and the plus button at the stock limit
  let minusDisabled = "";
  let plusDisabled = "";

  if (item.qty <= 1) {
    minusDisabled = "disabled";
  }

  if (item.qty >= item.stock) {
    plusDisabled = "disabled";
  }

  const priceEach = formatPrice(item.price);
  const lineTotal = formatPrice(item.price * item.qty);

  return `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" />
      <div>
        <h3><a href="product.html?id=${item.id}">${item.name}</a></h3>
        <p>${priceEach} each</p>
      </div>
      <div class="qty-control">
        <button class="decrease" data-id="${item.id}" aria-label="Decrease" ${minusDisabled}>
          <i class="fa-solid fa-minus"></i>
        </button>
        <span>${item.qty}</span>
        <button class="increase" data-id="${item.id}" aria-label="Increase" ${plusDisabled}>
          <i class="fa-solid fa-plus"></i>
        </button>
      </div>
      <p class="item-total">${lineTotal}</p>
      <button class="remove-btn" data-id="${item.id}" aria-label="Remove item">
        <i class="fa-solid fa-trash-can"></i>
      </button>
    </div>`;
}


// ---------------------------------------------------------
// STEP 19: Show the whole cart
// ---------------------------------------------------------
function showCart() {
  const items = getCartItems();

  // 1. Empty cart: show a message and stop
  if (items.length === 0) {
    cartContent.innerHTML = `
      <div class="card empty-state">
        <i class="fa-solid fa-cart-shopping"></i>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything yet.</p>
        <a href="shop.html" class="btn">Start shopping</a>
      </div>`;
    return;
  }

  // 2. Work out the numbers
  const totals = getTotals(items);
  const itemCount = getCartCount(getCurrentUser());

  // 3. Choose the delivery text and the note under the total
  let deliveryText = formatPrice(totals.delivery);
  const amountForFree = FREE_DELIVERY_FROM - totals.subtotal;
  let note = `Add ${formatPrice(amountForFree)} more to get free delivery.`;

  if (totals.delivery === 0) {
    deliveryText = "Free";
    note = "You get free delivery on this order!";
  }

  // 4. Build every line of the cart
  const rows = items.map((item) => {
    return createCartRow(item);
  });

  // 5. Put the cart and the order summary on the page
  cartContent.innerHTML = `
    <div class="cart-layout">
      <section class="card">
        <div class="card-header">
          <h2>Shopping cart (${itemCount} items)</h2>
          <button class="btn btn-danger btn-sm" id="clear-cart">
            <i class="fa-solid fa-trash"></i> Clear cart
          </button>
        </div>

        ${rows.join("")}
      </section>

      <aside class="card">
        <div class="card-header">
          <h2>Order summary</h2>
        </div>

        <div class="summary-row"><span>Subtotal</span><span>${formatPrice(totals.subtotal)}</span></div>
        <div class="summary-row"><span>VAT (7.5%)</span><span>${formatPrice(totals.vat)}</span></div>
        <div class="summary-row"><span>Delivery</span><span>${deliveryText}</span></div>
        <div class="summary-row total"><span>Total</span><span>${formatPrice(totals.total)}</span></div>

        <p class="summary-note">
          <i class="fa-solid fa-truck-fast"></i>
          ${note}
        </p>

        <div class="summary-actions">
          <button class="btn btn-block" id="checkout-btn">
            <i class="fa-solid fa-lock"></i> Checkout
          </button>
          <a href="shop.html" class="btn btn-outline btn-block">Continue shopping</a>
        </div>
      </aside>
    </div>`;
}


// ---------------------------------------------------------
// STEP 20: Change a quantity
// ---------------------------------------------------------
// change is 1 (plus button) or -1 (minus button)
function changeQuantity(productId, change) {
  const user = getCurrentUser();

  const cartItem = user.cart.find((item) => {
    return item.id === productId;
  });

  cartItem.qty = cartItem.qty + change;

  saveCurrentUser(user);
  updateBadges();
  showCart(); // draw the cart again with the new numbers
}


// ---------------------------------------------------------
// STEP 21: Remove one item
// ---------------------------------------------------------
function removeItem(productId) {
  const user = getCurrentUser();

  // keep every item except this one
  user.cart = user.cart.filter((item) => {
    return item.id !== productId;
  });

  saveCurrentUser(user);
  updateBadges();
  showCart();
  showToast("Item removed");
}


// ---------------------------------------------------------
// STEP 22: Empty the cart
// ---------------------------------------------------------
function clearCart() {
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Window/confirm
  const isSure = confirm("Remove everything from your cart?");

  if (!isSure) {
    return;
  }

  const user = getCurrentUser();
  user.cart = [];

  saveCurrentUser(user);
  updateBadges();
  showCart();
}


// ---------------------------------------------------------
// STEP 23: Checkout (turn the cart into an order)
// ---------------------------------------------------------
function checkout() {
  const user = getCurrentUser();
  const items = getCartItems();
  const totals = getTotals(items);

  // 1. Ask first
  const isSure = confirm(`Place this order for ${formatPrice(totals.total)}?`);

  if (!isSure) {
    return;
  }

  // 2. Copy the items. We save the name and price, so that old
  //    orders stay correct if a price changes later.
  const orderItems = items.map((item) => {
    return {
      id: item.id,
      name: item.name,
      image: item.image,
      price: item.price,
      qty: item.qty,
    };
  });

  // 3. Make the order number: CT-1001, CT-1002 ...
  const orderNumber = 1001 + user.orders.length;

  // 4. Build the order object
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString
  const newOrder = {
    id: "CT-" + orderNumber,
    date: new Date().toISOString(),
    status: "processing",
    items: orderItems,
    subtotal: totals.subtotal,
    vat: totals.vat,
    delivery: totals.delivery,
    total: totals.total,
  };

  // 5. unshift() puts the newest order at the start of the array
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/unshift
  user.orders.unshift(newOrder);

  // 6. Empty the cart and save
  user.cart = [];
  saveCurrentUser(user);

  // 7. Show a message, then go to the Orders page
  showToast("Order placed successfully!");

  setTimeout(() => {
    window.location.href = "orders.html";
  }, 1200);
}


// ---------------------------------------------------------
// STEP 24: Make every button in the cart work
// ---------------------------------------------------------
// The buttons are created by JavaScript, so we use ONE listener
// on the whole cart and check which button was clicked.
cartContent.addEventListener("click", (event) => {
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Element/closest
  const decreaseButton = event.target.closest(".decrease");
  const increaseButton = event.target.closest(".increase");
  const removeButton = event.target.closest(".remove-btn");
  const clearButton = event.target.closest("#clear-cart");
  const checkoutButton = event.target.closest("#checkout-btn");

  if (decreaseButton) {
    // Read: https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset
    const productId = Number(decreaseButton.dataset.id);
    changeQuantity(productId, -1);
  }

  if (increaseButton) {
    const productId = Number(increaseButton.dataset.id);
    changeQuantity(productId, 1);
  }

  if (removeButton) {
    const productId = Number(removeButton.dataset.id);
    removeItem(productId);
  }

  if (clearButton) {
    clearCart();
  }

  if (checkoutButton) {
    checkout();
  }
});


// ---------------------------------------------------------
// STEP 25: Load the products and start the page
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
    .then((data) => {
      products = data;
      showCart();
    })
    .catch((error) => {
      // runs if anything above went wrong
      console.log(error);
      cartContent.innerHTML = `<p class="results-text">Could not load products.</p>`;
    });
}

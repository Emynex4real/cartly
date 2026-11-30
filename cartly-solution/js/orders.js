// =========================================================
// ORDERS.JS - used by orders.html
// =========================================================
// WHAT THIS FILE DOES
//   - protects the page, shows the user's name, sidebar, log out
//   - shows the orders in a table, with status tabs
//   - shows one order in a pop-up window (a "modal")
//   - marks an order as received or cancels it
//
// YOUR HTML NEEDS
//   .sidebar, .menu-btn, .sidebar-close, .overlay, .logout-btn,
//   .user-name, .user-initials, .cart-count, .wishlist-count,
//   #order-tabs with .category-btn buttons (data-status="all",
//   "processing", "delivered", "cancelled"), #orders-content,
//   #order-modal, #modal-title, #modal-body, .modal-close
//
// Place an order from the Cart page before testing.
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
// STEP 17: Get the elements and remember the chosen tab
// ---------------------------------------------------------
const ordersContent = document.querySelector("#orders-content");
const orderTabs = document.querySelector("#order-tabs");
const modal = document.querySelector("#order-modal");
const modalTitle = document.querySelector("#modal-title");
const modalBody = document.querySelector("#modal-body");
const modalCloseButton = document.querySelector(".modal-close");

let activeStatus = "all";


// ---------------------------------------------------------
// STEP 18: Get the orders that have a certain status
// ---------------------------------------------------------
function getOrdersByStatus(status) {
  const user = getCurrentUser();

  if (status === "all") {
    return user.orders;
  }

  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
  const matchingOrders = user.orders.filter((order) => {
    return order.status === status;
  });

  return matchingOrders;
}


// ---------------------------------------------------------
// STEP 19: Show the count on each tab, e.g. "Processing (2)"
// ---------------------------------------------------------
function showTabCounts() {
  const tabs = orderTabs.querySelectorAll(".category-btn");

  tabs.forEach((tab) => {
    // Read: https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset
    const status = tab.dataset.status;
    const count = getOrdersByStatus(status).length;
    const label = capitalize(status);

    tab.textContent = `${label} (${count})`;

    // only the chosen tab is green
    if (status === activeStatus) {
      tab.classList.add("active");
    } else {
      tab.classList.remove("active");
    }
  });
}


// ---------------------------------------------------------
// STEP 20: Count the items inside one order
// ---------------------------------------------------------
function countItems(order) {
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce
  const itemCount = order.items.reduce((count, item) => {
    return count + item.qty;
  }, 0);

  return itemCount;
}


// ---------------------------------------------------------
// STEP 21: Build ONE row of the orders table
// ---------------------------------------------------------
function createOrderRow(order) {
  const date = formatDate(order.date);
  const itemCount = countItems(order);
  const total = formatPrice(order.total);
  const status = capitalize(order.status);

  return `
    <tr>
      <td><strong>${order.id}</strong></td>
      <td>${date}</td>
      <td>${itemCount}</td>
      <td>${total}</td>
      <td><span class="status ${order.status}">${status}</span></td>
      <td><button class="link-btn view-btn" data-id="${order.id}">View</button></td>
    </tr>`;
}


// ---------------------------------------------------------
// STEP 22: Show the orders table
// ---------------------------------------------------------
function showOrders() {
  showTabCounts();

  const user = getCurrentUser();
  const orders = getOrdersByStatus(activeStatus);

  // 1. Nothing to show: print a message and stop
  if (orders.length === 0) {
    let message = "No orders with this status.";

    if (user.orders.length === 0) {
      message = "You haven't placed any orders yet.";
    }

    ordersContent.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-box-open"></i>
        <h3>No orders here</h3>
        <p>${message}</p>
        <a href="shop.html" class="btn btn-sm">Go to shop</a>
      </div>`;
    return;
  }

  // 2. Build the rows
  const rows = orders.map((order) => {
    return createOrderRow(order);
  });

  // 3. Put the rows inside the table
  ordersContent.innerHTML = `
    <div class="table-wrapper">
      <table class="table">
        <thead>
          <tr>
            <th>Order</th>
            <th>Date</th>
            <th>Items</th>
            <th>Total</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          ${rows.join("")}
        </tbody>
      </table>
    </div>`;
}


// ---------------------------------------------------------
// STEP 23: Build one product line for the pop-up
// ---------------------------------------------------------
function createModalItem(item) {
  const priceEach = formatPrice(item.price);
  const lineTotal = formatPrice(item.price * item.qty);

  return `
    <div class="modal-item">
      <img src="${item.image}" alt="${item.name}" />
      <div>
        <h4>${item.name}</h4>
        <p>${item.qty} x ${priceEach}</p>
      </div>
      <strong>${lineTotal}</strong>
    </div>`;
}


// ---------------------------------------------------------
// STEP 24: Open the pop-up for one order
// ---------------------------------------------------------
function openModal(orderId) {
  // 1. Find the order
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find
  const user = getCurrentUser();

  const order = user.orders.find((item) => {
    return item.id === orderId;
  });

  modalTitle.textContent = `Order ${order.id}`;

  // 2. Only "processing" orders get the two buttons
  let actions = "";

  if (order.status === "processing") {
    actions = `
      <div class="summary-actions">
        <button class="btn" data-action="delivered" data-id="${order.id}">
          <i class="fa-solid fa-circle-check"></i> Mark as received
        </button>
        <button class="btn btn-danger" data-action="cancelled" data-id="${order.id}">
          Cancel order
        </button>
      </div>`;
  }

  // 3. Prepare the delivery text
  let deliveryText = formatPrice(order.delivery);

  if (order.delivery === 0) {
    deliveryText = "Free";
  }

  // 4. Build the product lines
  const itemLines = order.items.map((item) => {
    return createModalItem(item);
  });

  // 5. Put everything inside the pop-up
  modalBody.innerHTML = `
    <p class="results-text">
      Placed on ${formatDate(order.date)} &middot;
      <span class="status ${order.status}">${capitalize(order.status)}</span>
    </p>

    ${itemLines.join("")}

    <div style="margin-top: 1.25rem">
      <div class="summary-row"><span>Subtotal</span><span>${formatPrice(order.subtotal)}</span></div>
      <div class="summary-row"><span>VAT (7.5%)</span><span>${formatPrice(order.vat)}</span></div>
      <div class="summary-row"><span>Delivery</span><span>${deliveryText}</span></div>
      <div class="summary-row total"><span>Total</span><span>${formatPrice(order.total)}</span></div>
    </div>

    ${actions}`;

  // 6. Show the pop-up
  modal.classList.add("open");
}


// ---------------------------------------------------------
// STEP 25: Close the pop-up
// ---------------------------------------------------------
function closeModal() {
  modal.classList.remove("open");
}


// ---------------------------------------------------------
// STEP 26: Change the status of an order
// ---------------------------------------------------------
function updateStatus(orderId, newStatus) {
  // 1. Ask before cancelling
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Window/confirm
  if (newStatus === "cancelled") {
    const isSure = confirm("Cancel this order?");

    if (!isSure) {
      return;
    }
  }

  // 2. Find the order and change it
  const user = getCurrentUser();

  const order = user.orders.find((item) => {
    return item.id === orderId;
  });

  order.status = newStatus;

  // 3. Save, then update the page
  saveCurrentUser(user);
  closeModal();
  showOrders();
  showToast(`Order ${orderId} is now ${newStatus}`);
}


// ---------------------------------------------------------
// STEP 27: Make the tabs and buttons work
// ---------------------------------------------------------
// 1. A tab was clicked
orderTabs.addEventListener("click", (event) => {
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Element/closest
  const tab = event.target.closest(".category-btn");

  if (!tab) {
    return;
  }

  activeStatus = tab.dataset.status;
  showOrders();
});

// 2. A "View" button was clicked
ordersContent.addEventListener("click", (event) => {
  const viewButton = event.target.closest(".view-btn");

  if (viewButton) {
    openModal(viewButton.dataset.id);
  }
});

// 3. A button inside the pop-up was clicked
modalBody.addEventListener("click", (event) => {
  // [data-action] means "any element that has data-action"
  const actionButton = event.target.closest("[data-action]");

  if (actionButton) {
    updateStatus(actionButton.dataset.id, actionButton.dataset.action);
  }
});

// 4. The X button closes the pop-up
modalCloseButton.addEventListener("click", () => {
  closeModal();
});

// 5. Clicking the dark background (not the white box) closes it too
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Event/target
modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});


// ---------------------------------------------------------
// STEP 28: Start the page
// ---------------------------------------------------------
if (currentUser) {
  showOrders();
}

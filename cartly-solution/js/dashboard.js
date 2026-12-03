// =========================================================
// DASHBOARD.JS - used by dashboard.html
// =========================================================
// WHAT THIS FILE DOES
//   - protects the page and welcomes the user
//   - logs the user out
//   - shows the products and searches them
//   - adds products to the cart, removes them and shows the total
//
// YOUR HTML NEEDS
//   #first-name, #logout-btn, #search, #products, #cart-list,
//   #cart-total
//
// Build signup.js and login.js first. Then build the steps below
// in order and test each one before the next.
// =========================================================


// ---------------------------------------------------------
// STEP 1: Protect the page
// ---------------------------------------------------------
// login.js saved the user under "currentUser". If nothing is
// saved, nobody is logged in.
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Storage/getItem
const savedUser = localStorage.getItem("currentUser");

if (savedUser === null) {
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Window/location
  window.location.href = "login.html";
}

// JSON.parse() turns the text back into an object
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse
const currentUser = JSON.parse(savedUser);


// ---------------------------------------------------------
// STEP 2: Welcome the user by their first name
// ---------------------------------------------------------
const firstNameText = document.querySelector("#first-name");

if (currentUser !== null) {
  // split(" ") cuts the name at every space: "Ada Obi" -> ["Ada", "Obi"]
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
  const names = currentUser.name.split(" ");
  firstNameText.textContent = names[0];
}


// ---------------------------------------------------------
// STEP 3: The log out button
// ---------------------------------------------------------
const logoutButton = document.querySelector("#logout-btn");

logoutButton.addEventListener("click", () => {
  // forget who is logged in, then go to the log in page
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Storage/removeItem
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
});


// ---------------------------------------------------------
// STEP 4: Get the elements and make the two arrays
// ---------------------------------------------------------
const productsGrid = document.querySelector("#products");
const searchInput = document.querySelector("#search");
const cartList = document.querySelector("#cart-list");
const cartTotal = document.querySelector("#cart-total");

// every product from products.json (empty until fetch is done)
let allProducts = [];

// the products in the cart
let cart = [];


// ---------------------------------------------------------
// STEP 5: Show a number as Naira, e.g. 85000 -> "₦85,000"
// ---------------------------------------------------------
function formatPrice(amount) {
  // toLocaleString() adds the commas
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString
  return "₦" + amount.toLocaleString();
}


// ---------------------------------------------------------
// STEP 6: Show products on the page
// ---------------------------------------------------------
function showProducts(products) {
  // 1. Nothing to show: write a message and stop
  if (products.length === 0) {
    productsGrid.innerHTML = `<p>No products found.</p>`;
    return;
  }

  // 2. map() turns every product into a card (text).
  //    data-id remembers which product the button belongs to.
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
  const cards = products.map((product) => {
    return `
      <article class="product-card">
        <div class="product-img">
          <img src="${product.image}" alt="${product.name}" />
        </div>
        <div class="product-info">
          <h3 class="product-name">${product.name}</h3>
          <p class="price">${formatPrice(product.price)}</p>
          <button class="btn btn-sm add-btn" data-id="${product.id}">Add to cart</button>
        </div>
      </article>`;
  });

  // 3. join("") glues the cards into one piece of text
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/join
  productsGrid.innerHTML = cards.join("");

  // 4. The buttons exist now, so we can listen for clicks
  // Read: https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll
  const addButtons = document.querySelectorAll(".add-btn");

  addButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // dataset.id reads data-id="...". It is text, so we use Number().
      // Read: https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset
      console.log("Add to cart button clicked for product id:", button.dataset.id);
      const productId = Number(button.dataset.id);
      addToCart(productId);
    });
  });
}


// ---------------------------------------------------------
// STEP 7: Search the products by name
// ---------------------------------------------------------
// The "input" event runs every time the user types a letter.
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event
searchInput.addEventListener("input", () => {
  const searchText = searchInput.value.trim().toLowerCase();

  // filter() keeps the products whose name includes the text
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes
  const matchingProducts = allProducts.filter((product) => {
    return product.name.toLowerCase().includes(searchText);
  });

  showProducts(matchingProducts);
});


// ---------------------------------------------------------
// STEP 8: Save the cart
// ---------------------------------------------------------
// Every user has their own cart, so the key has their email
// in it, for example "cart-ada@mail.com".
function saveCart() {
  const cartKey = "cart-" + currentUser.email;
  localStorage.setItem(cartKey, JSON.stringify(cart));
}


// ---------------------------------------------------------
// STEP 9: Add a product to the cart
// ---------------------------------------------------------
function addToCart(productId) {
  // 1. Is it already in the cart?
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find
  const productInCart = cart.find((product) => {
    return product.id === productId;
  });

  if (productInCart) {
    // Read: https://developer.mozilla.org/en-US/docs/Web/API/Window/alert
    alert("This product is already in your cart.");
    return;
  }

  // 2. Find the product with this id
  const productToAdd = allProducts.find((product) => {
    return product.id === productId;
  });

  console.log("Adding product to cart:", productToAdd);

  // 3. Put it in the cart, save the cart and show it
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push
  cart.push(productToAdd);
  saveCart();
  showCart();
}


// ---------------------------------------------------------
// STEP 10: Remove a product from the cart
// ---------------------------------------------------------
function removeFromCart(productId) {
  // filter() keeps every product EXCEPT this one
  cart = cart.filter((product) => {
    return product.id !== productId;
  });

  saveCart();
  showCart();
}


// ---------------------------------------------------------
// STEP 11: Show the cart and the total
// ---------------------------------------------------------
function showCart() {
  // 1. Add up the prices. reduce() keeps a running total,
  //    and the 0 at the end is where the total starts.
  // Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce
  const total = cart.reduce((sum, product) => {
    return sum + product.price;
  }, 0);

  cartTotal.textContent = formatPrice(total);

  // 2. Empty cart: write a message and stop
  if (cart.length === 0) {
    cartList.innerHTML = `<li>Your cart is empty.</li>`;
    return;
  }

  // 3. Turn every product into a list item
  const items = cart.map((product) => {
    return `
      <li class="cart-item">
        <div>
          <h3>${product.name}</h3>
          <p>${formatPrice(product.price)}</p>
        </div>
        <button class="remove-btn" data-id="${product.id}" aria-label="Remove ${product.name}">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </li>`;
  });

  cartList.innerHTML = items.join("");

  // 4. Make the remove buttons work
  const removeButtons = document.querySelectorAll(".remove-btn");

  removeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const productId = Number(button.dataset.id);
      removeFromCart(productId);
    });
  });
}


// ---------------------------------------------------------
// STEP 12: Start the page
// ---------------------------------------------------------
if (currentUser !== null) {
  // 1. Load this user's saved cart, if there is one
  const savedCart = localStorage.getItem("cart-" + currentUser.email);

  if (savedCart !== null) {
    cart = JSON.parse(savedCart);
  }

  showCart();

  // 2. Load the products with fetch().
  //    It only works with Live Server, not by double-clicking the file.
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
      showProducts(allProducts);
    })
    .catch((error) => {
      // runs if anything above went wrong
      console.log(error);
      productsGrid.innerHTML = `<p>Could not load products.</p>`;
    });
}

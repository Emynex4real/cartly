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
// HOW TO USE THIS FILE
//   Build signup.js and login.js first. Each step tells you WHAT
//   to build. Write your code under the step's comments and test
//   each step before the next.
// =========================================================


// ---------------------------------------------------------
// STEP 1: Protect the page
// ---------------------------------------------------------
// 1. Get "currentUser" from localStorage.
// 2. If it is null (nobody is logged in), send the visitor to
//    login.html with window.location.href
// 3. Turn the saved text into an object with JSON.parse() and
//    store it in a variable called currentUser.
//
// Test: log out (or clear Local Storage) and open dashboard.html.
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Storage/getItem
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Window/location
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse



// ---------------------------------------------------------
// STEP 2: Welcome the user by their first name
// ---------------------------------------------------------
// 1. Get the #first-name element.
// 2. If currentUser is not null:
//    a. split(" ") the user's name: "Ada Obi" -> ["Ada", "Obi"]
//    b. put the first item (index 0) in the element's textContent
//
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split



// ---------------------------------------------------------
// STEP 3: The log out button
// ---------------------------------------------------------
// 1. Get the #logout-btn button and add a "click" listener.
// 2. Inside it: remove "currentUser" from localStorage, then go
//    to login.html
//
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Storage/removeItem



// ---------------------------------------------------------
// STEP 4: Get the elements and make the two arrays
// ---------------------------------------------------------
// 1. Store these in variables: #products, #search, #cart-list
//    and #cart-total.
// 2. Make two arrays with let (they will change later):
//    - allProducts = []   every product from products.json
//    - cart = []          the products in the cart



// ---------------------------------------------------------
// STEP 5: Show a number as Naira, e.g. 85000 -> "₦85,000"
// ---------------------------------------------------------
// Write a function called formatPrice(amount).
// 1. Use toLocaleString() to add the commas.
// 2. Return "₦" + the amount with commas.
//
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString



// ---------------------------------------------------------
// STEP 6: Show products on the page
// ---------------------------------------------------------
// Write a function called showProducts(products). Inside it:
// 1. If the array is empty, show "No products found." in the
//    products grid and stop (return).
// 2. Use map() to turn every product into a card (template literal)
//    with the image, name, price and an "Add to cart" button.
//    Give the button the class "add-btn" and data-id="${product.id}"
//    so you know which product it belongs to.
// 3. Use join("") and put the cards in the grid's innerHTML.
// 4. NOW the buttons exist: get every .add-btn with querySelectorAll()
//    and use forEach() to add a "click" listener to each one.
//    Inside it, read the id with Number(button.dataset.id) and call
//    addToCart(productId) (you write addToCart in step 9).
//
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/join
// Read: https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset



// ---------------------------------------------------------
// STEP 7: Search the products by name
// ---------------------------------------------------------
// 1. Add an "input" listener to the search box (it runs on every letter).
// 2. Inside it:
//    a. read the search text, trim() it and make it lowercase
//    b. use filter() on allProducts to keep the products whose name
//       (in lowercase) includes() the search text
//    c. call showProducts() with the products you kept
//
// Test: type "lamp", then type something that matches nothing.
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes



// ---------------------------------------------------------
// STEP 8: Save the cart
// ---------------------------------------------------------
// Every user has their own cart, so the key has their email in it,
// for example "cart-ada@mail.com".
// Write a function called saveCart().
// 1. Make the key: "cart-" + currentUser.email
// 2. Save the cart array with setItem() and JSON.stringify().



// ---------------------------------------------------------
// STEP 9: Add a product to the cart
// ---------------------------------------------------------
// Write a function called addToCart(productId). Inside it:
// 1. Use find() on the cart to see if this product is already there.
//    If it is, alert("This product is already in your cart.") and stop.
// 2. Use find() on allProducts to get the product with this id.
// 3. push() it into the cart, then call saveCart() and showCart().
//
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Window/alert
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push



// ---------------------------------------------------------
// STEP 10: Remove a product from the cart
// ---------------------------------------------------------
// Write a function called removeFromCart(productId).
// 1. Use filter() to keep every product in the cart EXCEPT this one,
//    and store the result back in cart.
// 2. Call saveCart() and showCart().



// ---------------------------------------------------------
// STEP 11: Show the cart and the total
// ---------------------------------------------------------
// Write a function called showCart(). Inside it:
// 1. Use reduce() to add up the prices in the cart (start at 0).
//    Put formatPrice(total) in #cart-total.
// 2. If the cart is empty, show <li>Your cart is empty.</li> in the
//    cart list and stop (return).
// 3. Use map() to turn every product into an <li class="cart-item">
//    with the name, the price and a remove button. Give the button
//    the class "remove-btn" and data-id="${product.id}", and use the
//    icon fa-solid fa-trash-can.
// 4. Use join("") and put the items in the cart list's innerHTML.
// 5. Get every .remove-btn and add a "click" listener to each one
//    that calls removeFromCart() with Number(button.dataset.id).
//
// Test: Wireless Earbuds (₦85,000) + Red Lipstick (₦8,500) = ₦93,500
// Read: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce



// ---------------------------------------------------------
// STEP 12: Start the page
// ---------------------------------------------------------
// Only do this if currentUser is not null.
// 1. Get this user's saved cart from localStorage ("cart-" + email).
//    If it is not null, turn it back into an array with JSON.parse()
//    and store it in cart.
// 2. Call showCart().
// 3. Load the products with fetch("data/products.json"):
//    - first .then():  if response.ok is false, throw an error,
//                      otherwise return response.json()
//    - second .then(): store the products in allProducts and call
//                      showProducts(allProducts)
//    - .catch():       console.log the error and show
//                      "Could not load products." in the grid
//
// Test: add items, refresh the page. Then log in as another user:
//       their cart should be empty.
// Read: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch

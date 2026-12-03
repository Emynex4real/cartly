# Cartly: Online Shopping Website (Final Frontend Project)

Build **Cartly**, an online store where people can browse products, sign up, log in and
fill a shopping cart on their own
dashboard.

You will use **HTML, CSS and JavaScript only**. There is no backend. Everything a user does
(signing up, logging in, adding to the cart) is saved in the browser with `localStorage`.

Everything you need is in this folder and on this page: designs, images, product data,
colours, fonts, icons and the full list of features. Read the whole page once before you
start coding.

---

## Table of contents

1. [What's in this folder](#1-whats-in-this-folder)
2. [How to run your project](#2-how-to-run-your-project)
3. [The pages you will build](#3-the-pages-you-will-build)
4. [Page-by-page requirements](#4-page-by-page-requirements)
5. [The data](#5-the-data)
6. [Money](#6-money)
7. [JavaScript you must use](#7-javascript-you-must-use)
8. [Style guide](#8-style-guide)
9. [Which image goes where](#9-which-image-goes-where)
10. [Which icon goes where](#10-which-icon-goes-where)
11. [Things to research](#11-things-to-research)
12. [Suggested build order](#12-suggested-build-order)
13. [Final checklist](#13-final-checklist)
14. [Bonus challenges](#14-bonus-challenges)
15. [Credits](#15-credits)

---

## 1. What's in this folder

```
cartly-starter/
├── README.md                ← this page (your project brief)
├── index.html  about.html  contact.html
├── signup.html  login.html  dashboard.html
├── css/
│   ├── style.css            ← shared styles (landing pages + auth pages)
│   └── dashboard.css        ← dashboard-only styles
├── js/                      ← one JS file per page (index.js, login.js, dashboard.js, ...)
├── data/
│   └── products.json        ← 24 products (load them with fetch)
├── design/
│   ├── desktop-*.jpg        ← every page at 1440px wide
│   ├── mobile-*.jpg         ← every page at 375px wide
│   └── active-states/       ← open menu, open question, sign up error
└── images/
    ├── logo-mark.svg        ← the logo icon
    ├── favicon.svg          ← the browser tab icon
    ├── hero.jpg, about-*.jpg, contact-support.jpg, auth-*.jpg
    ├── avatars/             ← team members and customer photos
    └── products/            ← 24 product photos (.webp)
```

**The HTML, CSS and JS files are already created for you, but they are empty guides.**
Each file has comments that tell you **what to build, step by step**:

- **HTML files**: the `<head>` is ready (fonts, icons, CSS). The `<body>` has a comment for
  every section, with the class names and ids you must use.
- **CSS files**: a comment for every part of the page, telling you what to style.
- **JS files**: numbered steps. Each step says what to write and links to the MDN page
  that explains it.

Write your code **under each comment**, one step at a time, and test in the browser before
moving to the next step. Use the class names and ids from the comments, because your HTML,
CSS and JavaScript all depend on them.

Keep every HTML file in the **same folder** (no sub-folders for pages). That way every page
can use the same paths like `images/hero.jpg` and `data/products.json`.

> **Tip:** open the designs side by side with your code. Match the layout, spacing and
> colours as closely as you can. They don't need to be pixel-perfect.

---

## 2. How to run your project

Open the folder in VS Code and use **Live Server** (right-click `index.html` → *Open with Live Server*).

> **Why?** `fetch("data/products.json")` does **not** work if you double-click the HTML file
> (the address starts with `file://`). It only works through a server, such as Live Server
> (the address starts with `http://`).

---

## 3. The pages you will build

There are **6 pages** in 3 groups.

| Group | Page | File | Design |
|---|---|---|---|
| **Landing pages** (anyone can visit) | Home | `index.html` | `desktop-home.jpg` |
| | About | `about.html` | `desktop-about.jpg` |
| | Contact | `contact.html` | `desktop-contact.jpg` |
| **Auth pages** | Sign up | `signup.html` | `desktop-signup.jpg` |
| | Log in | `login.html` | `desktop-login.jpg` |
| **Dashboard** (must be logged in) | Dashboard | `dashboard.html` | `desktop-dashboard.jpg` |

Each page also has a `mobile-*.jpg` design.

**How a user moves through the site:**

```
Home / About / Contact ──► Sign up ──► Log in ──► Dashboard ──► Log out ──► Log in
```

---

## 4. Page-by-page requirements

### Every landing page (Home, About, Contact)

- [ ] **Navbar** with the logo, links (Home, About, Contact) and **Log in** / **Sign up** buttons.
      The link for the current page is green.
- [ ] On screens **900px or smaller**, the links are hidden and a **hamburger button** (☰) shows.
      Clicking it opens and closes the menu, and the icon changes to an **X**.
      See `active-states/mobile-menu-open.jpg`.
- [ ] If the user is **already logged in**, replace Log in / Sign up with a **My Dashboard** button.
- [ ] **Footer** with logo, short text, social icons, two link columns and contact details.
      The year in `© 2026 Cartly` must come from JavaScript (`new Date().getFullYear()`).

### Home (`index.html`)

- [ ] **Hero**: tag, big heading, text, two buttons, three stats, hero image with a small
      "Free delivery" card on top of it.
- [ ] **Shop by category**: 4 cards. Each card links to `dashboard.html`.
- [ ] **Featured products**: load `products.json` with `fetch`, then use `filter()` to keep
      only products where `featured` is `true` and show them as cards. **Don't type these
      cards in HTML. Build them with JavaScript.**
- [ ] **Why shop with Cartly?**: 4 features with icons.
- [ ] **Testimonials**: 3 customer cards with stars, text, photo, name and city.
- [ ] **Newsletter**: email input + Subscribe button. Check the email is valid.
      Show an error message or a thank-you message under the form.

### About (`about.html`)

- [ ] Page header with breadcrumb (`Home / About`).
- [ ] "Our story" section: image left, text right with a check list.
- [ ] "What drives us": 3 cards (Mission, Vision, Values).
- [ ] Dark stats band with 4 numbers.
- [ ] "How we work": text left, image right.
- [ ] "Meet the team": 4 team cards with photo, name, role and social icons.
- [ ] Green call-to-action box with a button to Sign up.

### Contact (`contact.html`)

- [ ] Page header with breadcrumb.
- [ ] 4 info cards (address, phone, email, opening hours).
- [ ] Contact form: full name, email, subject (dropdown), message.
  - Name must not be empty.
  - Email must be valid.
  - A subject must be chosen.
  - Message must be at least 10 characters.
  - Show each error in red **under its input** and give the input a red border.
  - If everything is OK, show a green success message and clear the form.
- [ ] **FAQ accordion**: 4 questions. Clicking a question opens its answer and closes the
      others. The **+** icon rotates into an **x**. See `active-states/desktop-faq-open.jpg`.

### Sign up (`signup.html`)

- [ ] Two halves: image on the left, form on the right. On mobile the image is hidden.
- [ ] Fields: full name, email, password.
- [ ] Show a red message above the form (see `active-states/desktop-signup-errors.jpg`) if:
  - a box is empty
  - the password is shorter than 6 characters
  - the email is **already used** by another user (use `find()`)
- [ ] If all is good: save the new user (see [section 5](#5-the-data)) and go to `login.html`.

### Log in (`login.html`)

- [ ] Same layout as Sign up.
- [ ] Email + password. Show a red message if a box is empty.
- [ ] Use `find()` to look for a user with that email **and** password.
  - Not found → red message "Incorrect email or password."
  - Found → save them as the current user and go to the dashboard.

### Dashboard (`dashboard.html`)

Build it in this order, testing each part before the next.

- [ ] **Protected**: if nobody is logged in, send the visitor to `login.html`.
- [ ] **Top bar** with the logo and a **Log out** button. Log out removes the current user and goes to
      the login page.
- [ ] **Welcome heading**: "Welcome, **Ada**!" (first name only).
- [ ] **Products**: load `products.json` with `fetch` and show every product as a card with its
      image, name, price and an **Add to cart** button. **Build the cards with JavaScript.**
- [ ] **Search box**: filters the products **as you type** (by name, not case-sensitive).
      If nothing matches, show "No products found."
- [ ] **Add to cart**: puts the product in the cart. If it is already there, say so with `alert()`.
- [ ] **Your cart**: shows the name and price of each product, with a **remove** button.
      When it is empty, show "Your cart is empty."
- [ ] **Total**: the prices in the cart added together. It updates when you add or remove.
- [ ] The cart is **still there** after you refresh the page, and each user has their **own** cart.
- [ ] On screens **900px or smaller**, the cart moves **above** the products.

---

## 5. The data

### Products: `data/products.json`

There are 24 products, 6 in each category. Each one looks like this:

```json
{
  "id": 1,
  "name": "Wireless Earbuds",
  "category": "electronics",
  "price": 85000,
  "rating": 4.6,
  "reviews": 312,
  "stock": 25,
  "image": "images/products/wireless-earbuds.webp",
  "featured": true,
  "description": "Compact true-wireless earbuds with clear sound..."
}
```

- `price` is in **Naira** as a plain number. Show it as `₦85,000` using `toLocaleString()`.
- `category` is one of `electronics`, `fashion`, `home`, `beauty`.
- `stock: 0` means **out of stock** (product id 5 is out of stock, so test with it).
- **Do not change this file.** Read it with `fetch`:

```js
fetch("data/products.json")
  .then((response) => response.json())
  .then((products) => {
    // use the products here
  });
```

(Add `.catch()` and check `response.ok`, like we did in the fetch lessons.)

### Saved in `localStorage`

| Key | What it holds |
|---|---|
| `"users"` | An **array** of every user that has signed up (saved with `JSON.stringify`) |
| `"currentUser"` | The user who is logged in. Remove it on log out. |
| `"cart-"` + email | That user's cart: an **array of products**, e.g. `"cart-ada@mail.com"` |

Each user object looks like this:

```js
{
  name: "Ada Obi",
  email: "ada@mail.com",      // save it in lowercase
  password: "secret123"
}
```

> ⚠️ **Important:** saving passwords in `localStorage` is **only OK for learning**. Real websites
> never do this. They use a server and encrypt passwords.

---

## 6. Money

Prices are in Naira, e.g. `₦85,000`. The cart total is all the prices added together.

**Example:** Wireless Earbuds (₦85,000) + Red Lipstick (₦8,500) = **₦93,500**

---

## 7. JavaScript you must use

This project is about **arrays** and the **DOM**. Your code must use all of these:

| JavaScript | Where you will use it |
|---|---|
| `fetch` + `.then()` + `.catch()` | Loading `products.json` |
| `map()` + `join("")` | Turning products and cart items into HTML |
| `filter()` | Featured products, search, removing from the cart |
| `find()` | Checking for a used email, logging in, finding a product |
| `includes()` | Search |
| `reduce()` | Cart total |
| `forEach()` | Adding listeners to many buttons |
| `push()` | Adding a user, adding to the cart |
| `addEventListener` | `click`, `submit`, `input` |
| `classList` add / toggle | Menu, questions, messages |
| Template literals | Building the HTML for cards |
| `localStorage` + `JSON` | Saving users and carts |

---

## 8. Style guide

### Colours

| Name | Hex | Used for |
|---|---|---|
| Primary (green) | `#0E7C66` | Buttons, links, active items, logo |
| Primary dark | `#0A5C4C` | Button hover |
| Primary light | `#E7F4F1` | Hero background, icon circles |
| Accent (orange) | `#F59E0B` | Stars, stats numbers, footer icons |
| Dark | `#1F2937` | Headings, main text, footer background |
| Grey | `#6B7280` | Paragraphs, labels |
| Light grey | `#9CA3AF` | Category labels on cards |
| Border | `#E5E7EB` | Card borders, input borders |
| Background | `#F5F7F6` | Grey sections, dashboard background, image boxes |
| White | `#FFFFFF` | Cards, navbar, dashboard top bar |
| Error (red) | `#DC2626` | Error messages, remove button on hover |
| Success | `#16A34A` | Success messages |

> **Tip:** put the colours in CSS variables at the top of your CSS:
> ```css
> :root {
>   --primary: #0e7c66;
>   --dark: #1f2937;
>   /* ... */
> }
> ```

### Font

**Poppins** from Google Fonts, weights **400, 500, 600, 700**. Put this in the `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
```

| Text | Size | Weight |
|---|---|---|
| Hero heading | 52px (`3.25rem`), 38px on mobile | 700 |
| Page header heading | 40px (`2.5rem`) | 700 |
| Section heading | 32px (`2rem`) | 700 |
| Card heading | 16 to 18px | 600 |
| Body text | 16px (`1rem`) | 400 |
| Small text / labels | 13 to 14px | 400 to 500 |

### Sizes and spacing

- Page content width: **max 1200px**, centred, 90% wide on small screens.
- Section padding: **80px** top and bottom (56px on mobile).
- Corner radius: buttons and inputs **8px**, cards **12px**, big images and CTA boxes **24px**.
- Card shadow (on hover): `0 4px 20px rgba(17, 24, 39, 0.06)`.
- Navbar and dashboard top bar height: **76px**. Dashboard cart width: **320px**.

### Breakpoints (the designs are 1440px and 375px wide)

| Screen width | What changes |
|---|---|
| ≤ 1024px | 4-column grids become 2 columns |
| ≤ 900px | Navbar links → hamburger menu; dashboard becomes 1 column, with the cart on top |
| ≤ 768px | Two-column sections (hero, about, contact, auth) stack into one column; auth image is hidden |
| ≤ 560px | Feature, team, footer and form-row grids become 1 column |
| ≤ 420px | Product grid becomes 1 column |

**No sideways scrolling on any page at 375px.**

---

## 9. Which image goes where

| File | Where it goes |
|---|---|
| `images/logo-mark.svg` | Logo icon in the navbar, footer, auth pages and dashboard (next to the word **Cartly**) |
| `images/favicon.svg` | Browser tab icon: `<link rel="icon" type="image/svg+xml" href="images/favicon.svg" />` |
| `images/hero.jpg` | Home: hero image (right side) |
| `images/products/wireless-earbuds.webp` | Home: Electronics category card |
| `images/products/high-top-sneakers.webp` | Home: Fashion category card |
| `images/products/table-lamp.webp` | Home: Home category card |
| `images/products/noir-perfume.webp` | Home: Beauty category card |
| `images/avatars/customer-funmi.jpg` | Home: testimonial 1 (Funmi Adebayo, Lagos) |
| `images/avatars/customer-chidi.jpg` | Home: testimonial 2 (Chidi Okafor, Enugu) |
| `images/avatars/customer-grace.jpg` | Home: testimonial 3 (Grace Musa, Abuja) |
| `images/about-store.jpg` | About: "Our story" image |
| `images/about-warehouse.jpg` | About: "How we work" image |
| `images/about-team.jpg` | Spare image. Use it anywhere you like (e.g. a bonus "Careers" section) |
| `images/avatars/team-daniel.jpg` | About: Daniel Okon, Founder & CEO |
| `images/avatars/team-amaka.jpg` | About: Amaka Eze, Head of Operations |
| `images/avatars/team-tunde.jpg` | About: Tunde Bakare, Lead Developer |
| `images/avatars/team-zainab.jpg` | About: Zainab Bello, Customer Support Lead |
| `images/contact-support.jpg` | Contact: image next to the form |
| `images/auth-signup.jpg` | Sign up: left half |
| `images/auth-login.jpg` | Log in: left half |
| `images/products/*.webp` | Product cards (the path is in `products.json`) |

Always write a helpful `alt` text, e.g. `alt="Woman holding shopping bags"`.

---

## 10. Which icon goes where

We use **Font Awesome 6** (free). Put this in the `<head>` of every page:

```html
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
```

Then use an icon like this: `<i class="fa-solid fa-cart-shopping"></i>`.

| Where | Icon class |
|---|---|
| Hamburger menu / close | `fa-solid fa-bars` / `fa-solid fa-xmark` |
| Arrow on "Start shopping" | `fa-solid fa-arrow-right` |
| Free delivery, fast delivery | `fa-solid fa-truck-fast` |
| Secure payment, original product | `fa-solid fa-shield-halved` |
| Easy returns | `fa-solid fa-rotate-left` |
| 24/7 support | `fa-solid fa-headset` |
| Full star / half star / empty star | `fa-solid fa-star` / `fa-solid fa-star-half-stroke` / `fa-regular fa-star` |
| Facebook / Instagram / X / LinkedIn / GitHub | `fa-brands fa-facebook-f` / `fa-brands fa-instagram` / `fa-brands fa-x-twitter` / `fa-brands fa-linkedin-in` / `fa-brands fa-github` |
| Address / phone / email / hours | `fa-solid fa-location-dot` / `fa-solid fa-phone` / `fa-solid fa-envelope` / `fa-solid fa-clock` |
| Check list ticks, success message | `fa-solid fa-circle-check` |
| Mission / Vision / Values | `fa-solid fa-bullseye` / `fa-solid fa-eye` / `fa-solid fa-handshake` |
| Send message button | `fa-solid fa-paper-plane` |
| FAQ open / close | `fa-solid fa-plus` (rotate it 45° when open) |
| My Dashboard button | `fa-solid fa-gauge` |
| Log out button | `fa-solid fa-right-from-bracket` |
| "Your cart" heading | `fa-solid fa-cart-shopping` |
| Remove from cart | `fa-solid fa-trash-can` |

**No emojis in place of icons or images.**

---

## 11. Things to research

We haven't covered everything below in class. That's on purpose: finding answers is part of
being a developer. Look them up on **MDN** (developer.mozilla.org) or **W3Schools**.

| Topic | Search for | You need it for |
|---|---|---|
| `localStorage` | "MDN localStorage setItem getItem" | Saving users and carts |
| `JSON.stringify` / `JSON.parse` | "MDN JSON.stringify" | localStorage can only save **text** |
| `window.location.href` | "MDN window.location" | Moving to another page with JavaScript |
| `toLocaleString()` | "MDN Number toLocaleString" | `85000` → `85,000` |
| `data-*` attributes | "MDN dataset" | Knowing **which** card button was clicked |
| `alert()` | "MDN window.alert" | "Already in your cart" |
| Regular expression for email | "javascript validate email regex" | Newsletter and contact form |
| `position: sticky` | "MDN position" | Sticky navbar |
| CSS Grid `repeat()` / `aspect-ratio` / `object-fit` | "MDN grid-template-columns repeat" | Product grids and square product images |

---

## 12. Suggested build order

Don't try to build everything at once. Finish and test each step before moving on.

1. **Set up.** Open the starter files and read the comments in each one. Write your CSS
   variables, reset, buttons and container.
2. **Landing pages (HTML + CSS).** Navbar, footer, Home, About, Contact. Make them responsive.
3. **Landing page JavaScript.** Hamburger menu, footer year, newsletter, contact form
   validation, FAQ accordion, featured products with `fetch`.
4. **Sign up and Log in.** Checking the form, saving users to `localStorage`, logging in.
5. **Dashboard, part 1.** Protect the page, welcome the user, log out.
6. **Dashboard, part 2.** Product cards from the data, then search.
7. **Dashboard, part 3.** Add to cart, show the cart, remove, total, save the cart.
8. **Polish.** Test on mobile, fix spacing, test every error message, clean up your code.

---

## 13. Final checklist

Before you submit, check every item:

- [ ] All 6 pages exist and every link works (no broken links).
- [ ] Every page looks right at **1440px** and **375px** (use DevTools device mode). No sideways scrolling.
- [ ] No errors in the browser console (F12 → Console).
- [ ] Product cards and the cart are **built with JavaScript** from data.
- [ ] Opening the dashboard while logged out sends you to the login page.
- [ ] Sign up → log in → log out → log in again works, and your cart is still there.
- [ ] Two different users have **separate** carts.
- [ ] The cart total is correct (test with the example in [section 6](#6-money)).
- [ ] All images have `alt` text. No emojis are used as icons.
- [ ] Your code is neat: good names, indentation, and short comments that explain each section.
- [ ] Your project is pushed to **GitHub** and live on **GitHub Pages** (or Netlify / Vercel).

---

## 14. Bonus challenges

Finished early? Try some of these:

- **Category buttons** (All, Electronics, Fashion, Home, Beauty) that work with the search.
- **Sort** the products by price, low → high and high → low.
- **Out of stock**: disable the button for products with `stock: 0`.
- **Quantity** buttons (− 1 +) in the cart.
- **Show / hide password** button on Sign up and Log in.
- **Number of items** in the cart next to "Your cart".
- **Dark mode** toggle that is remembered (`localStorage`).

---

## 15. Credits

- Product photos: [DummyJSON](https://dummyjson.com) (test data for learning projects).
  Some photos show real brand labels. Cartly is a learning project and is not connected to these brands.
- Lifestyle photos: [Unsplash](https://unsplash.com) (free to use).
- Portraits: [randomuser.me](https://randomuser.me).
- Icons: [Font Awesome](https://fontawesome.com) (free). Font: [Poppins](https://fonts.google.com/specimen/Poppins).

Good luck, and have fun building!

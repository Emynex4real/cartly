# Cartly: Teacher Guide

This is for you, not the students. It explains what's in this folder, what to hand out,
a suggested schedule and a marking rubric.

---

## What's in this folder

```
frontend project/
├── TEACHER-GUIDE.md      ← this file
├── cartly-starter/       ← GIVE THIS TO STUDENTS (zip it)
│   ├── README.md         ← the full project brief (everything on one page)
│   ├── *.html, css/, js/ ← empty guide files: comments only, no solution code
│   ├── design/           ← 6 desktop + 6 mobile designs + 3 active states
│   ├── data/products.json
│   └── images/           ← logo, favicon, hero/about/contact/auth photos, avatars, 24 products
└── cartly-solution/      ← YOUR reference solution (don't share until after marking)
    ├── 6 HTML pages
    ├── css/style.css, css/dashboard.css
    ├── js/ (one file per page)
    ├── data/, images/    ← copies of the starter assets
```

Run the solution with **Live Server** from inside `cartly-solution/` (open `index.html`).
To see the dashboard, sign up with any email, then log in. Everything is saved in your browser's localStorage.
To reset, open DevTools → Application → Local Storage and clear it.

---

## How it fits what they've learned

The JavaScript stays within what's in `web development/`: functions, DOM, events, form
validation (like `form.js`), `map` / `filter` / `reduce` / `find`
(array-methods-class), and `fetch` + `.then()` + `.catch()` (fetch-api-class).
Each page in the solution has its own JavaScript file with every function it uses, so a few
pieces (such as `getUsers` and the menu code) are repeated across files. If you change one of
them, change it in every file that has it.

The accordion and nav toggle match the `practice/` projects (questions, nav-bar).

A few things are **new on purpose**, and the brief lists them under "Things to research":
`localStorage` + `JSON`, `dataset`, `toLocaleString` and `alert()`.
It's worth giving a 20-minute intro to **localStorage + JSON** before week 2, since
sign up, log in and the cart depend on it.

A bigger version of this project (with a shop, product page, wishlist, orders and profile) is
saved on the `full-version` git branch. You could use it later as an advanced project.

---

## Suggested schedule (3 weeks)

| Week | Students build | Check-in |
|---|---|---|
| 1 | Setup, CSS variables, navbar, footer, Home, About, Contact (HTML + CSS, responsive) | Landing pages match the designs on desktop and mobile |
| 2 | Landing-page JS (menu, accordion, contact validation, featured products with fetch), Sign up, Log in | Can sign up, log in, and see a "logged in" state |
| 3 | Dashboard (products, search, cart, total), polish, deploy to GitHub Pages | Live link + GitHub repo submitted |

---

## Marking rubric (100 marks)

| Area | Marks | What to look for |
|---|---|---|
| **Design accuracy** | 15 | Matches the designs: colours, font, spacing, images and icons in the right places |
| **Responsive** | 10 | Works at 375px and 1440px, hamburger menu, cart above products on mobile, no sideways scroll |
| **Landing pages** | 15 | Home, About, Contact complete; contact validation; FAQ accordion; featured products from fetch |
| **Sign up and log in** | 20 | Error messages, used email check, login with find(), page protection, log out |
| **Products and search** | 15 | Cards built from data; search works as you type; "No products found" |
| **Cart** | 15 | Add, no duplicates, remove, correct total, saved per user |
| **Code quality** | 10 | Clear names, small functions, comments, indentation, no console errors |

**Quick test script for marking (about 5 minutes per student):**

1. Open at 375px: menu opens, no sideways scroll.
2. Open `dashboard.html` while logged out → should go to login.
3. Sign up with wrong data (see errors), then correctly → login. Log in → dashboard.
4. Type "parfum" in the search → only Noir and Bloom show.
5. Add Wireless Earbuds + Red Lipstick → total must be **₦93,500**.
6. Add Wireless Earbuds again → message, and the total does not change.
7. Refresh → the cart is still there. Remove both → total ₦0.
8. Add one item, log out, sign up and log in as a second user → their cart must be empty.

---

## Common mistakes to watch for

- Opening the HTML with `file://` → `fetch` fails. They must use Live Server.
- Saving to localStorage without `JSON.stringify` (they get `"[object Object]"`).
- Forgetting `Number()` when reading ids from `dataset`. `"3" === 3` is false.
- Adding listeners to buttons **before** the cards exist.
- Changing the cart but forgetting to save it and show it again.
- Forgetting the `0` at the end of `reduce()`.
- One global cart for everybody instead of a cart **per user**.
- Typing product cards straight into the HTML instead of building them with JavaScript.

---

## Assets and credits

- Product photos come from DummyJSON (made for test projects). A few show real brand
  labels (e.g. the perfume bottles, the body wash). That's fine for a classroom project; the
  product names in the data are generic.
- Lifestyle photos are from Unsplash (free licence); portraits are from randomuser.me.
- Icons: Font Awesome 6 free (CDN). Font: Poppins (Google Fonts).
- Both CDNs need internet. If your lab is offline, download Font Awesome and Poppins and link
  them locally.

<div align="center">

# 🛒 Shopping Cart: Full-Stack E-Commerce Web App

A server-rendered online store. Buyers browse products, leave star reviews and keep a wishlist and a cart; sellers list, edit and remove their own products.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![EJS](https://img.shields.io/badge/EJS-B4CA65?style=for-the-badge&logo=ejs&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap_5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![Passport](https://img.shields.io/badge/Passport.js-34E27A?style=for-the-badge&logo=passport&logoColor=white)

<img src="docs/screenshots/home.png" alt="Landing page" width="90%">

</div>

---

## ✨ Features

| | |
|---|---|
| 🔐 **Authentication** | Sign up and log in with Passport.js (local strategy). Passwords are salted and hashed by `passport-local-mongoose`; sessions are kept in an HTTP-only cookie. |
| 👥 **Buyer and seller roles** | Users pick a role at sign-up. Only sellers see the **New** link and the Edit / Delete buttons. |
| 🛡️ **Ownership checks** | A seller can edit or delete only the products they created (`isProductAuthor` middleware). |
| 📦 **Product CRUD** | Create, list, view, update (`PATCH`) and delete (`DELETE`) products through RESTful routes, with `method-override` for HTML forms. |
| ⭐ **Reviews and ratings** | 1-5 star reviews with comments and dates, stored in their own collection and linked to the product. Deleting a product removes its reviews too. |
| ❤️ **Wishlist (AJAX)** | The heart icon toggles a product in the wishlist without a page reload (Axios + a JSON route). Logged-out users get a `401` and are sent to the login page. |
| 🛍️ **Cart** | Add products to the cart; the cart page lists them with the total, and the navbar shows the item count. |
| ✅ **Validation** | Server-side with **Joi** schemas for products and reviews, plus Bootstrap client-side form validation. |
| 💬 **Flash messages** | Success and error banners after every action (`connect-flash`). |

## 📸 Screenshots

<table>
  <tr>
    <td align="center"><b>Product catalogue</b><br><img src="docs/screenshots/products.png" alt="Products"></td>
    <td align="center"><b>Product page with reviews (seller view)</b><br><img src="docs/screenshots/show.png" alt="Product page"></td>
  </tr>
  <tr>
    <td align="center"><b>Cart</b><br><img src="docs/screenshots/cart.png" alt="Cart"></td>
    <td align="center"><b>Sign up as buyer or seller</b><br><img src="docs/screenshots/signup.png" alt="Sign up"></td>
  </tr>
  <tr>
    <td align="center"><b>Seller: add a product</b><br><img src="docs/screenshots/new.png" alt="New product"></td>
    <td align="center"><b>Login</b><br><img src="docs/screenshots/login.png" alt="Login"></td>
  </tr>
</table>

## 🏗️ Architecture

```mermaid
flowchart LR
    B[Browser<br/>EJS pages + Bootstrap + Axios] -->|HTTP / AJAX| E[Express server]
    E --> M[Middleware<br/>isLoggedIn · isSeller · isProductAuthor · Joi validation]
    M --> R[Routers<br/>products · reviews · auth · cart · wishlist API]
    R --> O[Mongoose models<br/>User · Product · Review]
    O --> D[(MongoDB)]
    E -.-> P[Passport.js<br/>sessions]
```

**Data model**

- **User**: username, hashed password, email, gender, `role` (buyer / seller), `wishlist[]` and `cart[]` (references to Product)
- **Product**: name, image URL, price, description, in-stock flag, `reviews[]` (references to Review), `author` (reference to User)
- **Review**: rating (0-5), comment, timestamps

## 🔌 Routes

| Method | Path | Access | What it does |
|---|---|---|---|
| GET | `/` | public | Landing page |
| GET | `/products` | public | All products |
| GET | `/products/:id` | logged in | Product page with reviews |
| GET / POST | `/products/new`, `/products` | seller | Add a product |
| GET / PATCH | `/products/:id/edit`, `/products/:id` | seller, owner | Edit a product |
| DELETE | `/products/:id` | seller, owner | Delete a product and its reviews |
| POST | `/products/:productId/review` | logged in | Add a review |
| POST | `/products/:productId/like` | logged in (AJAX) | Toggle wishlist |
| GET | `/user/cart` | logged in | Cart with total |
| POST | `/user/:productId/add` | logged in | Add to cart |
| GET / POST | `/register`, `/login` | public | Sign up / log in |
| GET | `/logout` | logged in | Log out |

## 🚀 Getting started

**Requirements:** Node.js 18+ and MongoDB (local, or a free MongoDB Atlas cluster).

```bash
git clone https://github.com/codedchaitanya/Ecommerce-Website.git
cd Ecommerce-Website
npm install
cp .env.example .env      # then set MONGO_URL to your MongoDB connection string
npm start                 # nodemon, http://localhost:8080
```

To load sample products, uncomment `seedDB();` in `app.js` for one run.

| Variable | Default | Purpose |
|---|---|---|
| `MONGO_URL` | `mongodb://127.0.0.1:27017/shopping-cart` | MongoDB connection string |
| `PORT` | `8080` | Port the server listens on |

## 📁 Project structure

```
├── app.js               # Express setup: sessions, Passport, flash, routers
├── middleware.js        # isLoggedIn, isSeller, isProductAuthor, Joi validators
├── schema.js            # Joi schemas for products and reviews
├── seed.js              # sample products
├── models/              # User, Product, Review (Mongoose)
├── routes/
│   ├── productRoutes.js # product CRUD
│   ├── review.js        # reviews
│   ├── auth.js          # register / login / logout
│   ├── cart.js          # cart
│   └── api/productapi.js# wishlist toggle (AJAX)
├── views/               # EJS templates and partials
└── public/              # CSS (incl. star ratings) and client JS
```

## 🗺️ Roadmap

- [ ] Checkout and online payment (the `stripe` package is already a dependency)
- [ ] Remove from cart and quantity per item
- [ ] Delete review (button is in the UI, route not yet built)
- [ ] Wishlist page
- [ ] Deploy (Render / Railway + MongoDB Atlas)

## 👤 Author

**Chaitanya Roy**: [GitHub @codedchaitanya](https://github.com/codedchaitanya)

const express = require("express");
const { isLoggedIn } = require("../middleware");
const User = require("../models/User");
const router = express.Router();

// show the logged-in user's cart with the total
router.get("/user/cart", isLoggedIn, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("cart");
    const totalAmount = user.cart.reduce((sum, item) => sum + item.price, 0);
    res.render("cart/cart", { user, totalAmount });
  } catch (e) {
    res.status(500).render("error", { err: e.message });
  }
});

// add a product to the logged-in user's cart
router.post("/user/:productId/add", isLoggedIn, async (req, res) => {
  try {
    const { productId } = req.params;
    await User.findByIdAndUpdate(req.user._id, { $push: { cart: productId } });
    req.flash("success", "Added to cart");
    res.redirect(`/products/${productId}`);
  } catch (e) {
    res.status(500).render("error", { err: e.message });
  }
});

module.exports = router;

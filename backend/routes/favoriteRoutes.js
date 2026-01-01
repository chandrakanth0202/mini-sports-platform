const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {
  addFavorite,
  removeFavorite,
  getFavorites
} = require("../controllers/favoriteController");

// Add to favorites
router.post("/:matchId", auth, addFavorite);

// Remove from favorites
router.delete("/:matchId", auth, removeFavorite);

// Get all favorites
router.get("/", auth, getFavorites);

module.exports = router;

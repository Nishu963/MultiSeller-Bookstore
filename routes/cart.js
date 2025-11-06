const express = require("express");
const router = express.Router();
const { getDB } = require("../db");

// Add to cart
router.post("/add", async (req, res) => {
  try {
    const { buyer_id, book_id, quantity = 1 } = req.body;
    const db = getDB();
    await db.run(
      `INSERT INTO cart (buyer_id, book_id, quantity) VALUES (?, ?, ?)`,
      [buyer_id, book_id, quantity]
    );
    res.json({ message: "Added to cart" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add to cart" });
  }
});

// Get cart items for buyer
router.get("/", async (req, res) => {
  try {
    const { buyer_id } = req.query;
    const db = getDB();
    const items = await db.all("SELECT * FROM cart WHERE buyer_id=?", [
      buyer_id,
    ]);
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch cart" });
  }
});

module.exports = router;

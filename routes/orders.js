const express = require("express");
const router = express.Router();
const { getDB } = require("../db");

// Place order
router.post("/place", async (req, res) => {
  try {
    const { buyer_id } = req.body;
    const db = getDB();

    const items = await db.all("SELECT * FROM cart WHERE buyer_id=?", [
      buyer_id,
    ]);
    if (items.length === 0)
      return res.status(400).json({ error: "Cart is empty" });

    await db.run(
      "INSERT INTO orders (buyer_id, items, created_at) VALUES (?, ?, ?)",
      [buyer_id, JSON.stringify(items), new Date().toISOString()]
    );

    await db.run("DELETE FROM cart WHERE buyer_id=?", [buyer_id]);
    res.json({ message: "Order placed" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to place order" });
  }
});

// Get orders for buyer
router.get("/", async (req, res) => {
  try {
    const { buyer_id } = req.query;
    const db = getDB();
    const orders = await db.all("SELECT * FROM orders WHERE buyer_id=?", [
      buyer_id,
    ]);
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

module.exports = router;

const express = require("express");
const router = express.Router();
const { getDB } = require("../db");

// --- GET all books ---
router.get("/", async (req, res) => {
  try {
    const db = getDB();
    const books = await db.all("SELECT * FROM books");
    res.json(books);
  } catch (err) {
    console.error("Error fetching books:", err);
    res.status(500).json({ error: "Failed to fetch books" });
  }
});

// --- CRUD for seller ---
// Add new book
router.post("/", async (req, res) => {
  try {
    const { seller_id = 0, title, description = "", price, stock } = req.body;
    if (!title || !price || !stock)
      return res.status(400).json({ error: "Missing fields" });

    const db = getDB();
    await db.run(
      `INSERT INTO books (seller_id, title, description, price, stock) VALUES (?, ?, ?, ?, ?)`,
      [seller_id, title, description, price, stock]
    );
    res.status(201).json({ message: "Book added" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add book" });
  }
});

// Update book
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description = "", price, stock } = req.body;
    const db = getDB();
    const result = await db.run(
      `UPDATE books SET title=?, description=?, price=?, stock=? WHERE id=?`,
      [title, description, price, stock, id]
    );
    if (result.changes === 0)
      return res.status(404).json({ error: "Book not found" });
    res.json({ message: "Book updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update book" });
  }
});

// Delete book
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const db = getDB();
    const result = await db.run("DELETE FROM books WHERE id=?", [id]);
    if (result.changes === 0)
      return res.status(404).json({ error: "Book not found" });
    res.json({ message: "Book deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete book" });
  }
});

module.exports = router;

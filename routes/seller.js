const express = require("express");
const router = express.Router();
const { getDB } = require("../db"); // ensure you export getDB from db.js

// --- GET all books by seller ---
router.get("/books", async (req, res) => {
  try {
    const { seller_id } = req.query;
    if (!seller_id)
      return res.status(400).json({ error: "seller_id is required" });

    const db = getDB();
    const books = await db.all("SELECT * FROM books WHERE seller_id = ?", [
      seller_id,
    ]);
    res.json(books);
  } catch (err) {
    console.error("Error fetching seller books:", err);
    res.status(500).json({ error: "Failed to fetch seller books" });
  }
});

// --- ADD a new book ---
router.post("/books", async (req, res) => {
  try {
    const { seller_id, title, description, price, stock } = req.body;
    if (!seller_id || !title || !price || !stock) {
      return res
        .status(400)
        .json({ error: "seller_id, title, price, and stock are required" });
    }

    const db = getDB();
    await db.run(
      `INSERT INTO books (seller_id, title, description, price, stock) VALUES (?, ?, ?, ?, ?)`,
      [seller_id, title, description || "", price, stock]
    );

    res.status(201).json({ message: "Book added successfully" });
  } catch (err) {
    console.error("Error adding book:", err);
    res.status(500).json({ error: "Failed to add book" });
  }
});

// --- UPDATE book ---
router.put("/books/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, price, stock } = req.body;

    if (!title || !price || !stock) {
      return res
        .status(400)
        .json({ error: "title, price, and stock are required" });
    }

    const db = getDB();
    const result = await db.run(
      `UPDATE books SET title=?, description=?, price=?, stock=? WHERE id=?`,
      [title, description || "", price, stock, id]
    );

    if (result.changes === 0) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json({ message: "Book updated successfully" });
  } catch (err) {
    console.error("Error updating book:", err);
    res.status(500).json({ error: "Failed to update book" });
  }
});

// --- DELETE book ---
router.delete("/books/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const db = getDB();

    const result = await db.run("DELETE FROM books WHERE id = ?", [id]);
    if (result.changes === 0) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json({ message: "Book deleted successfully" });
  } catch (err) {
    console.error("Error deleting book:", err);
    res.status(500).json({ error: "Failed to delete book" });
  }
});

module.exports = router;

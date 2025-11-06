const sqlite3 = require("sqlite3").verbose();
const { open } = require("sqlite");

let db;

async function initDB() {
  db = await open({
    filename: "./database.sqlite",
    driver: sqlite3.Database,
  });

  console.log("✅ Connected to SQLite database");

  // --- Create tables ---
  await db.exec(`
    CREATE TABLE IF NOT EXISTS books (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      seller_id INTEGER DEFAULT 0,
      title TEXT,
      description TEXT,
      price INTEGER,
      stock INTEGER
    );
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS cart (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      buyer_id INTEGER,
      book_id INTEGER,
      quantity INTEGER
    );
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      buyer_id INTEGER,
      items TEXT,
      created_at TEXT
    );
  `);

  // --- Seed books if empty ---
  const count = await db.get("SELECT COUNT(*) as c FROM books");
  if (count.c === 0) {
    await db.run(`
      INSERT INTO books (title, description, price, stock)
      VALUES 
        ('Learn JavaScript', 'Beginner friendly JS book', 299, 10),
        ('Mastering Node', 'Deep dive into Node.js', 499, 5),
        ('React Native Guide', 'Build mobile apps', 399, 7)
    `);
    console.log("📚 Books seeded");
  }

  return db;
}

function getDB() {
  return db;
}

module.exports = { initDB, getDB };

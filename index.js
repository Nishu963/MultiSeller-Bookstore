const express = require("express");
const cors = require("cors");
const { initDB } = require("./db");

const bookRoutes = require("./routes/books");
const cartRoutes = require("./routes/cart");
const orderRoutes = require("./routes/orders");
const sellerRoutes = require("./routes/seller");

const app = express();
app.use(cors());
app.use(express.json());

// --- ROUTES ---
app.use("/books", bookRoutes);
app.use("/cart", cartRoutes);
app.use("/orders", orderRoutes);
app.use("/seller", sellerRoutes);

// --- DEFAULT ROOT ---
app.get("/", (req, res) => {
  res.json({
    message: "✅ Backend running successfully!",
    endpoints: [
      "/books",
      "/cart",
      "/orders",
      "/seller/books",
      "/seller/books/:id",
    ],
  });
});

// --- PORT CONFIG ---
// Expo: fixed port 5000, Codesandbox: dynamic via process.env.PORT
const EXPO_PORT = 5000;
const PORT = process.env.PORT || EXPO_PORT;

initDB().then(() => {
  const server = app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${server.address().port}`);
  });
});

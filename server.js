const express = require("express"); 
 // Why: import Express to create backend

const cors = require("cors");
 // Why: allow frontend to connect later

require("dotenv").config();
 // Why: load environment variables from .env

const app = express();
const http = require("http");
const { Server } = require("socket.io");
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

// Attach io to every request
app.use((req, res, next) => {
  req.io = io;
  next();
});

app.use(cors());
 // Why: enable cross-origin requests

app.use(express.json());
 // Why: read JSON data from requests

app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});
 // Why: test route to check server
const sequelize = require("./config/db");
 // Why: import database connection

sequelize.authenticate()
  .then(() => console.log("MySQL Connected ✅"))
  .catch(err => console.log(err));
 // Why: check if DB is connected

 const Product = require("./models/Product");

sequelize.sync()
  .then(() => console.log("Tables created ✅"));
 // Why: create table automatically in MySQL

 const productRoutes = require("./routes/productRoutes");

app.use("/api/products", productRoutes);
 // Why: all product APIs start with /api/products

server.listen(5000, () => {
  console.log("Real-time coffee server running on port 5000 🚀");
});
 // Why: start server on port 5000
 const authRoutes = require("./routes/authRoutes");

app.use("/api/auth", authRoutes);
     // Why: all auth APIs start with /api/auth
  function updateCartTotals() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let subtotal = 0;

  cart.forEach(item => {
    subtotal += item.price * (item.quantity || 1);
  });

  let delivery = 0;
  let discount = 0;
  let total = subtotal - discount + delivery;

  // UPDATE HTML
  document.getElementById("subtotal").innerText = "$" + subtotal;
  document.getElementById("delivery").innerText = "$" + delivery;
  document.getElementById("discount").innerText = "$" + discount;
  document.getElementById("total").innerText = "$" + total;
}
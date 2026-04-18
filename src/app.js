const express = require("express");
const app = express();
require("dotenv").config();

const cookies = require("cookie-parser");
const path = require("path");
const connectDB = require("./db/db");

// 👉 routes
const authRoutes = require("./routes/auth.routes");
const secureRoutes = require("./routes/secure.routes");
const captionRoutes = require("./routes/caption.routes");

// 👉 DB connect
connectDB();

// 👉 middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookies());

// 👉 view engine
app.set("view engine", "ejs");

// 👉 static files
app.use(express.static(path.join(__dirname, "public")));

// 👉 IMPORTANT: serve uploaded images
app.use("/uploads", express.static("uploads"));

// 👉 routes
app.use("/auth", authRoutes);
app.use("/secure", secureRoutes);
app.use("/caption", captionRoutes);

// 👉 home
app.get("/", (req, res) => {
  res.render("index");
});

// 👉 404 handler
app.use((req, res) => {
  res.status(404).render("404");
});

// 👉 global error handler
app.use((err, req, res, next) => {
  console.log("ERROR:", err);

  if (err.message === "Only image files allowed") {
    return res.status(400).json({ message: err.message });
  }

  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({ message: "File too large" });
  }

  res.status(500).json({ message: "Something went wrong" });
});

module.exports = app;

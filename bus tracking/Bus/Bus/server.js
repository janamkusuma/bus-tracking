const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Connect to SQLite Database (Creates 'users.db' if not exists)
const db = new sqlite3.Database("./users.db", (err) => {
  if (err) {
    console.error("Error connecting to the database:", err);
  } else {
    console.log("Connected to SQLite database.");
    db.run(
      `CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT UNIQUE,
        password TEXT
      )`
    );
  }
});

// 📝 **User Registration API**
app.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.json({ success: false, message: "All fields are required." });
  }

  const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
  db.run(sql, [name, email, password], function (err) {
    if (err) {
      console.error("Registration Error:", err);
      return res.json({ success: false, message: "Email already exists." });
    }
    res.json({ success: true, message: "Registration successful!" });
  });
});

// 🔑 **User Login API**
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.json({ success: false, message: "Missing email or password." });
  }

  const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
  db.get(sql, [email, password], (err, user) => {
    if (err) {
      console.error("Database error:", err);
      return res.json({ success: false, message: "Database error." });
    }

    if (user) {
      res.json({ success: true, message: "Login successful!", user });
    } else {
      res.json({ success: false, message: "Invalid email or password." });
    }
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

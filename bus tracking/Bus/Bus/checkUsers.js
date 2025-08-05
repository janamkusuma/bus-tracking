const sqlite3 = require("sqlite3").verbose();

// Connect to SQLite Database
const db = new sqlite3.Database("./users.db", (err) => {
  if (err) {
    return console.error("❌ Error connecting to database:", err.message);
  }
  console.log("✅ Connected to the SQLite database.");
});

// Fetch all users
db.all("SELECT * FROM users", [], (err, rows) => {
  if (err) {
    return console.error("❌ Error fetching users:", err.message);
  }
  
  console.log("📋 Registered Users:");
  console.table(rows); // Display users in a table format

  db.close(); // Close the database connection
});

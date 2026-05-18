const express = require("express");
const cors = require("cors");
require("dotenv").config();
const db = require("./database/db");
const leadRoutes = require("./routes/leadRoutes");

const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());


db.run(`
  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    city TEXT NOT NULL,
    property_type TEXT NOT NULL,
    system_size INTEGER,
    source TEXT,
    status TEXT DEFAULT 'New Lead',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);


app.use("/api/leads", leadRoutes);


app.get("/", (req, res) => {
  res.send("API Running");
});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});
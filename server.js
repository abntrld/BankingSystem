const express = require("express");
const { Pool } = require("pg");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("public")); // serve frontend files

// PostgreSQL connection
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "banking_system",
  password: "2486",
  port: 5432
});

/* ---------- REST API ---------- */

// GET all branches
app.get("/items", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM branches ORDER BY id");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching branches");
  }
});

// GET branch by ID
app.get("/items/:id", async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.query("SELECT * FROM branches WHERE id=$1", [id]);
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching branch");
  }
});

// CREATE branch
app.post("/items", async (req, res) => {
  const { name, city, address, phone } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO branches (name, city, address, phone) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, city, address, phone]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error creating branch");
  }
});

// UPDATE branch
app.put("/items/:id", async (req, res) => {
  const id = req.params.id;
  const { name, city, address, phone } = req.body;
  try {
    const result = await pool.query(
      "UPDATE branches SET name=$1, city=$2, address=$3, phone=$4 WHERE id=$5 RETURNING *",
      [name, city, address, phone, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error updating branch");
  }
});

// DELETE branch
app.delete("/items/:id", async (req, res) => {
  const id = req.params.id;
  try {
    await pool.query("DELETE FROM branches WHERE id=$1", [id]);
    res.send("Branch deleted");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting branch");
  }
});

/* ---------- START SERVER ---------- */
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

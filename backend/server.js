require("dotenv").config();

const express = require("express");
const cors = require("cors");
const pool = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", async (req, res) => {
  try {
    const [result] = await pool.query("SELECT 1");

    res.status(200).json({
      message: "API Running",
      db: "Connected",
    });
  } catch (error) {
    res.status(500).json({
      message: "Database Error",
      error: error.message,
    });
  }
});

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
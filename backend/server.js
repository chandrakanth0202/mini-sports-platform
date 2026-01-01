require("dotenv").config();
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const matchRoutes = require("./routes/matchRoutes");
const favoriteRoutes = require("./routes/favoriteRoutes");

const pool = require("./models/db"); // 👈 IMPORTANT

const app = express();

app.use(cors());
app.use(express.json());

// 🔴 force DB connection
pool.query("SELECT 1")
  .then(() => console.log("PostgreSQL test query successful"))
  .catch(err => console.error("PostgreSQL test query failed:", err));

app.use("/auth", authRoutes);
app.use("/matches", matchRoutes);
app.use("/favorites", favoriteRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

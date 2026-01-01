const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Log successful connection
pool.on("connect", () => {
  console.log("PostgreSQL connected");
});

// Log connection errors
pool.on("error", (err) => {
  console.error("PostgreSQL connection error:", err);
});

module.exports = pool;

const pool = require("./models/db");

async function seed() {
  try {
    // 1️⃣ Clear favorites FIRST
    await pool.query("DELETE FROM favorites");

    // 2️⃣ Then clear matches
    await pool.query("DELETE FROM matches");

    // 3️⃣ Insert fresh matches
    await pool.query(`
      INSERT INTO matches (sport, league, team_a, team_b, start_time)
      VALUES
      ('Cricket', 'IPL', 'RCB', 'CSK', NOW()),
      ('Football', 'EPL', 'Arsenal', 'Chelsea', NOW()),
      ('Tennis', 'ATP', 'Nadal', 'Djokovic', NOW())
    `);

    console.log("Matches seeded successfully");
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

seed();

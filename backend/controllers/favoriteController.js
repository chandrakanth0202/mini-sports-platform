const pool = require("../models/db");

exports.addFavorite = async (req, res) => {
  await pool.query(
    "INSERT INTO favorites(user_id, match_id) VALUES($1,$2)",
    [req.user.userId, req.params.matchId]
  );
  res.status(201).json({ message: "Added to favorites" });
};

exports.removeFavorite = async (req, res) => {
  await pool.query(
    "DELETE FROM favorites WHERE user_id=$1 AND match_id=$2",
    [req.user.userId, req.params.matchId]
  );
  res.json({ message: "Removed from favorites" });
};

exports.getFavorites = async (req, res) => {
  const favs = await pool.query(
    `SELECT m.* FROM favorites f
     JOIN matches m ON m.id = f.match_id
     WHERE f.user_id=$1`,
    [req.user.userId]
  );

  res.json(favs.rows);
};

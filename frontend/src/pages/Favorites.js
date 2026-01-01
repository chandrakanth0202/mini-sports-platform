import { useEffect, useState } from "react";
import api from "../services/api";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    api.get("/favorites").then(res => setFavorites(res.data));
  }, []);

  return (
    <div>
      <h2>Favorites</h2>

      {favorites.length === 0 && <p>No favorites</p>}

      {favorites.map(f => (
        <p key={f.id}>{f.team_a} vs {f.team_b}</p>
      ))}
    </div>
  );
}

import { useEffect, useState } from "react";
import api from "../services/api";

export default function Matches() {
  const [matches, setMatches] = useState([]);
  const [sport, setSport] = useState("");

  const loadMatches = async () => {
    const res = await api.get(`/matches${sport ? `?sport=${sport}` : ""}`);
    setMatches(res.data);
  };

  useEffect(() => {
    loadMatches();
  }, [sport]);

  const addFavorite = async (id) => {
    await api.post(`/favorites/${id}`);
    alert("Added to favorites");
  };

  return (
    <div>
      <h2>Matches</h2>

      <select onChange={(e) => setSport(e.target.value)}>
        <option value="">All</option>
        <option value="Cricket">Cricket</option>
        <option value="Football">Football</option>
        <option value="Tennis">Tennis</option>
      </select>

      {matches.length === 0 && <p>No matches found</p>}

      {matches.map(m => (
        <div key={m.id}>
          <p>{m.team_a} vs {m.team_b} ({m.sport})</p>
          <button onClick={() => addFavorite(m.id)}>❤️</button>
        </div>
      ))}
    </div>
  );
}

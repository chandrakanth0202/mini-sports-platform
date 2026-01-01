import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [matches, setMatches] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [error, setError] = useState("");

  // Axios instance with Authorization header
  const api = axios.create({
    baseURL: API_BASE,
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
    },
  });

  // 🔐 LOGIN
  const handleLogin = async () => {
    try {
      const res = await axios.post(`${API_BASE}/auth/login`, {
        email,
        password,
      });
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
      setError("");
    } catch (err) {
      setError("Login failed");
    }
  };

  // 📋 FETCH MATCHES
  const fetchMatches = async () => {
    const res = await api.get("/matches");
    setMatches(res.data);
  };

  // ⭐ FETCH FAVORITES
  const fetchFavorites = async () => {
    const res = await api.get("/favorites");
    setFavorites(res.data);
  };

  // ❤️ ADD FAVORITE
  const addFavorite = async (id) => {
    await api.post(`/favorites/${id}`);
    fetchFavorites();
  };

  // 🚪 LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setMatches([]);
    setFavorites([]);
  };

  // 🚀 LOAD DATA AFTER LOGIN
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (token) {
      fetchMatches();
      fetchFavorites();
    }
  }, [token]);

  // 🔐 LOGIN SCREEN
  if (!token) {
    return (
      <div style={{ padding: 40 }}>
        <h2>Login</h2>

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <button onClick={handleLogin}>Login</button>

        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    );
  }

  // 🏏 MATCHES + FAVORITES SCREEN
  return (
    <div style={{ padding: 40 }}>
      <h2>Matches</h2>
      <button onClick={logout}>Logout</button>

      <ul>
        {matches.map((m) => (
          <li key={m.id}>
            {m.sport} | {m.team_a} vs {m.team_b}
            <button onClick={() => addFavorite(m.id)}> ❤️ </button>
          </li>
        ))}
      </ul>

      <h2>Favorites</h2>
      <ul>
        {favorites.map((f) => (
          <li key={f.id}>
            {f.sport} | {f.team_a} vs {f.team_b}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

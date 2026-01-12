import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (login === "admin" && password === "1234") {
      localStorage.setItem("adminAuth", "true");
      navigate("/admin");
    } else {
      setError("Логин же пароль туура эмес");
    }
  };

  return (
    <div className="admin-login">
      <div className="admin-login-box">
        <h2>Админ логин</h2>

        <input
          type="text"
          placeholder="Логин"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
        />

        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

        <button onClick={handleLogin}>Кирүү</button>
      </div>
    </div>
  );
}

export default AdminLogin;
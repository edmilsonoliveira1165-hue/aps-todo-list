import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "../api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function handleLogin() {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      console.log("RESPOSTA DA API:", data);

      if (!response.ok) {
        alert(data.detail || "Erro no login");
        return;
      }

      localStorage.setItem(
        "token",
        data.access_token
      );

      console.log("TOKEN SALVO:", localStorage.getItem("token"));

      alert("Login realizado com sucesso!");

      navigate("/tasks");
    } catch (error) {
      console.error(error);
      alert("Erro ao fazer login");
    }
  }

  return (
    <div>
      <h1>Logar</h1>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Senha"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>
        Entrar
      </button>
    </div>
  );
}

export default Login;
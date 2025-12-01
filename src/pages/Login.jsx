import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/api/auth/login", { email, password });
      const token = res.data.token;

      if (token) {
        localStorage.setItem("token", token);
        setMsg("Login success");
        nav("/");
      } else {
        setMsg("Token missing");
      }
    } catch (err) {
      setMsg(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>
      <form onSubmit={submit}>
        <div>
          <label>Email</label><br />
          <input value={email} onChange={e => setEmail(e.target.value)} />
        </div>

        <div style={{ marginTop: 8 }}>
          <label>Password</label><br />
          <input type="password" value={password}
                 onChange={e => setPassword(e.target.value)} />
        </div>

        <div style={{ marginTop: 12 }}>
          <button type="submit">Login</button>
        </div>
      </form>

      {msg && <p>{msg}</p>}
    </div>
  );
}

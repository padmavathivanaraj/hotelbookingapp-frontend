import React, { useState } from "react";
// from src/admin/AddHotel.jsx
import api from "../../utils/api.js"; // use correct number of ../

import { useNavigate } from "react-router-dom";

export default function AddHotel() {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [msg, setMsg] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/api/hotels", { name, city }); // adjust endpoint
      setMsg("Hotel added");
      setTimeout(() => nav("/admin"), 800);
    } catch (err) {
      setMsg(err?.response?.data?.message || err.message || "Add hotel failed");
    }
  };

  return (
    <div className="container">
      <h2>Add Hotel</h2>
      <form onSubmit={submit}>
        <div><label>Name</label><br />
          <input value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div style={{ marginTop: 8 }}>
          <label>City</label><br />
          <input value={city} onChange={e => setCity(e.target.value)} />
        </div>
        <div style={{ marginTop: 12 }}>
          <button type="submit">Add</button>
        </div>
      </form>
      {msg && <p>{msg}</p>}
    </div>
  );
}

import React, { useState } from "react";
import api from "../../utils/api";
import { useNavigate } from "react-router-dom";

export default function AddRoom() {
  const [roomNumber, setRoomNumber] = useState("");
  const [price, setPrice] = useState("");
  const [hotelId, setHotelId] = useState("");
  const [msg, setMsg] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/api/rooms", {
        roomNumber,
        price: Number(price),
        hotelId: Number(hotelId),
      });
      setMsg("Room added");
      setTimeout(() => nav("/admin"), 600);
    } catch (err) {
      setMsg(err?.response?.data?.message || err.message || "Add room failed");
    }
  };

  return (
    <div className="container">
      <h2>Add Room</h2>
      <form onSubmit={submit}>
        <div><label>Room number</label><br />
          <input value={roomNumber} onChange={e => setRoomNumber(e.target.value)} />
        </div>
        <div style={{ marginTop: 8 }}>
          <label>Price</label><br />
          <input value={price} onChange={e => setPrice(e.target.value)} />
        </div>
        <div style={{ marginTop: 8 }}>
          <label>Hotel ID</label><br />
          <input value={hotelId} onChange={e => setHotelId(e.target.value)} />
        </div>
        <div style={{ marginTop: 12 }}>
          <button type="submit">Add Room</button>
        </div>
      </form>
      {msg && <p>{msg}</p>}
    </div>
  );
}

import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import HotelList from "./pages/HotelList";
import AdminDashboard from "./pages/AdminDashboard";
import AddHotel from "./pages/admin/AddHotel";
import AddRoom from "./pages/admin/AddRoom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HotelList />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Admin pages */}
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/add-hotel" element={<AddHotel />} />
      <Route path="/admin/add-room" element={<AddRoom />} />

      {/* fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;

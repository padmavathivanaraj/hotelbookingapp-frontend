import React from "react";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="container">
      <h2>Admin</h2>
      <div>
        <Link to="/admin/add-hotel">Add Hotel</Link> | <Link to="/admin/add-room">Add Room</Link>
      </div>
    </div>
  );
}

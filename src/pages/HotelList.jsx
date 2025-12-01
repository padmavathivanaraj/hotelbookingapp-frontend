import React from "react";
import { Link } from "react-router-dom";

/**
 * FINAL: Compact hotel list with 60×60 icon images
 */

export default function HotelList({ hotels = [] }) {
  const sample = hotels.length ? hotels : [
    {
      id: 1,
      name: "Sea View",
      location: "Southport",
      images: ["https://picsum.photos/seed/sea1/200/200"],
      rating: 7.0,
      ratingText: "Good",
      distance: "450 m from centre",
      desc: "Near Southport Beach with WiFi and private parking.",
      price: 1999
    },
    {
      id: 2,
      name: "Waterfront Southport Hotel",
      location: "Southport",
      images: ["https://picsum.photos/seed/water1/200/200"],
      rating: 8.5,
      ratingText: "Very good",
      distance: "500 m from centre",
      desc: "Stylish rooms with a waterside terrace.",
      price: 3499
    },
    {
      id: 3,
      name: "Albert & Victoria Hotel",
      location: "Southport",
      images: ["https://picsum.photos/seed/albert1/200/200"],
      rating: 7.4,
      ratingText: "Good",
      distance: "350 m from centre",
      desc: "Comfortable rooms near the seafront.",
      price: 1599
    }
  ];

  return (
    <>
      {/* TOP BAR */}
      <div className="topbar">
        <div className="topbar-inner">
          {/* Brand */}
          <a className="brand" href="/">
            <div className="logo">HB</div>
            <strong>HotelBooking</strong>
          </a>

          {/* Simple search pill (visual only) */}
          <div className="search-pill">
            <span style={{ fontWeight: 700 }}>Stays</span>
            <span>Southport · 2 adults · 1 room</span>
          </div>

          {/* Right buttons */}
          <div style={{ display: "flex", gap: 10 }}>
            <button className="auth-btn" onClick={() => (window.location.href = "/register")}>Register</button>
            <button className="auth-btn" onClick={() => (window.location.href = "/login")}>Sign in</button>
          </div>
        </div>
      </div>

      {/* PAGE CONTENT */}
      <div className="app-container">
        <div className="page-header">
          <h1 className="page-title">HotelBooking</h1>

          <div style={{ display: "flex", gap: 12 }}>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/admin">Admin</Link>
          </div>
        </div>

        <div className="main-layout">

          {/* SIDEBAR */}
          <aside className="sidebar">
            <div className="card">
              <div className="filter-title">Search</div>
              <div className="filter-row">
                <input placeholder="Hotel or location..." />
              </div>

              <div className="filter-title">Filters</div>
              <div className="filter-row">
                <label>Min rating</label>
                <select>
                  <option>Any</option>
                  <option>7+</option>
                  <option>8+</option>
                </select>
              </div>
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <main className="content">
            <div className="hero-card">
              <h2 style={{ margin: 0 }}>Hotels</h2>
              <p style={{ marginTop: 8, color: "var(--muted)" }}>.</p>
            </div>

            <div className="hotel-list">
              {sample.map(h => (
                <article key={h.id} className="hotel-card">

                  {/* SMALL ICON IMAGE */}
                  <div className="card-photo">
                    <img src={h.images[0]} alt={h.name} />
                  </div>

                  {/* CENTER CONTENT */}
                  <div className="card-content">
                    <h3 className="card-title">{h.name}</h3>
                    <div className="card-sub">
                      {h.location} · {h.distance}
                    </div>
                    <div className="card-desc">{h.desc}</div>
                  </div>

                  {/* RIGHT SIDE */}
                  <div className="card-side">
                    <div className="rating-box">
                      <div className="rating-num">{h.rating}</div>
                      <div className="rating-text">{h.ratingText}</div>
                    </div>

                    <div className="price-box">
                      <div className="price-amount">₹{h.price}</div>
                      <div className="price-sub">per night</div>
                      <button className="show-prices">Show prices</button>
                    </div>
                  </div>

                </article>
              ))}
            </div>
          </main>

        </div>
      </div>
    </>
  );
}

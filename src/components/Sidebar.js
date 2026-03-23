import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h3>💊 MediStock</h3>

      <Link to="/">🏠 Dashboard</Link>
      <Link to="/add">➕ Add Medicine</Link>
      <Link to="/alerts">🔔 Alerts</Link>
      <Link to="/user">👤 User</Link>
    </div>
  );
}

export default Sidebar;
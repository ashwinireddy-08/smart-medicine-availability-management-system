import React, { useEffect, useState } from "react";
import axios from "axios";

function Alerts() {

  const [lowStock, setLowStock] = useState([]);
  const [expiry, setExpiry] = useState([]);

  const API = "http://localhost:8082/medicine";

  useEffect(() => {
    axios.get(`${API}/low-stock`).then(res => setLowStock(res.data));
    axios.get(`${API}/expiry-alert`).then(res => setExpiry(res.data));
  }, []);

  return (
    <div>
      <h2>🔔 Alerts</h2>

      {/* Low Stock */}
      <div style={{ marginBottom: "20px" }}>
        <h4 style={{ color: "red" }}>🔴 Low Stock</h4>
        {lowStock.map(m => (
          <div className="card p-2 mb-2" key={m.id}>
            {m.name} (Qty: {m.quantity})
          </div>
        ))}
      </div>

      {/* Expiry */}
      <div>
        <h4 style={{ color: "orange" }}>⏰ Expiring Soon</h4>
        {expiry.map(m => (
          <div className="card p-2 mb-2" key={m.id}>
            {m.name} (Expiry: {m.expiryDate})
          </div>
        ))}
      </div>

    </div>
  );
}

export default Alerts;
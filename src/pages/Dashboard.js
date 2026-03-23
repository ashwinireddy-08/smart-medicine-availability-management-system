import React, { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function Dashboard() {

  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");

  const API = "http://localhost:8082/medicine";

  // Load Data
  useEffect(() => {
    axios.get(`${API}/all`)
      .then(res => setMedicines(res.data));
  }, []);

  // Delete
  const deleteMedicine = async (id) => {
    await axios.delete(`${API}/delete/${id}`);
    setMedicines(prev => prev.filter(m => m.id !== id));
  };

  // Filter search
  const filtered = medicines.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard">

      <h2>📊 Dashboard</h2>

      {/* 🔍 SEARCH */}
      <input
        className="input-box"
        placeholder="Search medicine..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 💳 CARDS */}
      <div className="cards">

        <div className="card-box blue">
          Total Medicines
          <h2>{medicines.length}</h2>
        </div>

        <div className="card-box red">
          Low Stock
          <h2>{medicines.filter(m => m.quantity < 10).length}</h2>
        </div>

        <div className="card-box green">
          Available
          <h2>{medicines.filter(m => m.quantity >= 10).length}</h2>
        </div>

      </div>

      {/* 📊 CHART */}
      <div className="box">
        <h4>📈 Stock Analytics</h4>

        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={medicines}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="quantity" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 📋 TABLE */}
      <div className="box">
        <h4>💊 Medicine List</h4>

        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Company</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map(m => (
              <tr key={m.id}>
                <td>{m.name}</td>
                <td>{m.company}</td>
                <td>{m.quantity}</td>
                <td>₹{m.price}</td>

                <td className={m.quantity < 10 ? "low" : "safe"}>
                  {m.quantity < 10 ? "Low" : "Available"}
                </td>

                <td>
                  <button
                    className="btn-delete"
                    onClick={() => deleteMedicine(m.id)}
                  >
                    ❌
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
}

export default Dashboard;
import React, { useState } from "react";
import axios from "axios";
import "../App.css";

function AddMedicine() {

  const [medicine, setMedicine] = useState({
    name: "",
    company: "",
    quantity: "",
    price: "",
    mfgDate: "",
    expiryDate: "",
    storeName: "",
    location: ""
  });

  const handleChange = (e) => {
    setMedicine({
      ...medicine,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:8082/medicine/add", medicine);
    alert("Medicine Added ✅");

    setMedicine({
      name: "",
      company: "",
      quantity: "",
      price: "",
      mfgDate: "",
      expiryDate: "",
      storeName: "",
      location: ""
    });
  };

  return (
    <div className="dashboard">

      <h2>➕ Add Medicine</h2>

      <div className="box">

        <form onSubmit={handleSubmit}>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>

            <input className="input-box" name="name" placeholder="Medicine Name" value={medicine.name} onChange={handleChange} />
            <input className="input-box" name="company" placeholder="Company" value={medicine.company} onChange={handleChange} />

            <input className="input-box" type="number" name="quantity" placeholder="Quantity" value={medicine.quantity} onChange={handleChange} />
            <input className="input-box" type="number" name="price" placeholder="Price" value={medicine.price} onChange={handleChange} />

            <input className="input-box" type="date" name="mfgDate" value={medicine.mfgDate} onChange={handleChange} />
            <input className="input-box" type="date" name="expiryDate" value={medicine.expiryDate} onChange={handleChange} />

            <input className="input-box" name="storeName" placeholder="Store Name" value={medicine.storeName} onChange={handleChange} />
            <input className="input-box" name="location" placeholder="Location" value={medicine.location} onChange={handleChange} />

          </div>

          <br />

          <button className="btn-main">
            🚀 Add Medicine
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddMedicine;
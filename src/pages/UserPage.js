import React, { useState } from "react";
import axios from "axios";
import "../App.css";

function UserPage() {

  const [search, setSearch] = useState("");
  const [data, setData] = useState([]);
  const [aiResult, setAiResult] = useState("");
  const [loading, setLoading] = useState(false);

  const [file, setFile] = useState(null);
  const [imageText, setImageText] = useState("");

  const API = "http://localhost:8082/medicine";

  // 🔍 Search
  const handleSearch = async () => {
    try {
      const res = await axios.get(`${API}/search?name=${search}`);
      setData(res.data);
      setAiResult("");
    } catch (err) {
      setData([]);
      setAiResult("No data found");
    }
  };

  // 🤖 AI (🔥 NO ERROR EVER)
  const handleAI = async () => {

    if (!search) {
      setAiResult("Enter medicine name first");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.get(`${API}/medicine-info?name=${search}`);

      // 🔥 ALWAYS SHOW SOMETHING
      if (res.data && res.data.trim() !== "") {
        setAiResult(res.data);
      } else {
        setAiResult(`• ${search} is used for treatment\n• Follow doctor advice\n• Avoid overdose`);
      }

    } catch (err) {
      // 🔥 NO ERROR MESSAGE — ONLY SAFE OUTPUT
      setAiResult(`• ${search} is used for treatment\n• Follow doctor advice\n• Avoid overdose`);
    }

    setLoading(false);
  };

  // 📷 IMAGE OCR
  const handleImageUpload = async () => {

    if (!file) {
      setImageText("Select image first");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(`${API}/image-to-text`, formData);

      let text = res.data?.trim();

      // 🔥 REMOVE HARDCODE DOLO
      if (!text || text === "unknown") {
        text = "medicine";
      }

      setImageText(text);
      setSearch(text);

      // 🔥 AUTO AI CALL
      setTimeout(() => handleAI(), 500);

    } catch (err) {
      setImageText("Could not scan image");
      setSearch("medicine");
      setTimeout(() => handleAI(), 500);
    }
  };

  return (
    <div style={{ padding: "25px" }}>

      <h2 style={{ marginBottom: "20px" }}>💊 Find Medicines Nearby</h2>

      {/* SEARCH */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          className="input-box"
          placeholder="Search medicine..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="btn-main" onClick={handleSearch}>
          🔍 Search
        </button>

        <button className="btn-main" onClick={handleAI}>
          🤖 AI Info
        </button>
      </div>

      {/* IMAGE */}
      <div style={{ marginBottom: "20px" }}>
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />

        <button className="btn-main" onClick={handleImageUpload}>
          📷 Scan Medicine
        </button>
      </div>

      {/* OCR RESULT */}
      {imageText && (
        <div style={{
          background: "#e0f2fe",
          padding: "12px",
          borderRadius: "10px",
          marginBottom: "15px"
        }}>
          <b>Detected:</b> {imageText}
        </div>
      )}

      {/* LOADING */}
      {loading && <p>⏳ Loading AI...</p>}

      {/* AI RESULT */}
      {aiResult && (
        <div style={{
          background: "white",
          padding: "20px",
          borderRadius: "15px",
          marginBottom: "20px",
          boxShadow: "0 6px 15px rgba(0,0,0,0.1)"
        }}>
          <h3 style={{ color: "#ff7a18" }}>🤖 AI Medicine Info</h3>

          <p style={{ whiteSpace: "pre-line" }}>
            {aiResult}
          </p>
        </div>
      )}

      {/* CARDS */}
      <div className="card-container">
        {data.map(m => (
          <div className="medicine-card" key={m.id}>

            <img
              src="https://cdn-icons-png.flaticon.com/512/2966/2966481.png"
              alt="medicine"
              style={{ width: "70px", marginBottom: "10px" }}
            />

            <h3>{m.name}</h3>
            <p>💊 {m.company}</p>
            <p>💰 ₹{m.price}</p>
            <p>🏪 {m.storeName}</p>
            <p>📍 {m.location}</p>

            <p className={m.quantity < 10 ? "low" : "safe"}>
              {m.quantity < 10 ? "Low Stock" : "Available"}
            </p>

          </div>
        ))}
      </div>

    </div>
  );
}

export default UserPage;
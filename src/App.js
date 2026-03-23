import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import AddMedicine from "./pages/AddMedicine";
import Alerts from "./pages/Alerts";
import UserPage from "./pages/UserPage";

function App() {
  return (
    <Router>
      <div className="app">
        <Sidebar />

        <div className="main">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add" element={<AddMedicine />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/user" element={<UserPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
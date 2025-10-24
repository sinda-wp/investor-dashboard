// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import InvestorDashboardHome from "./pages/InvestorDashboardHome";

export default function App() {
  return (
    <Router>
      <div style={{ display: "flex" }}>
        <Sidebar />
        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<InvestorDashboardHome />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

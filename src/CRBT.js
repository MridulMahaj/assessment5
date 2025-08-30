import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import BrowseTones from "./components/BrowseTones";
import Dashboard from "./components/Dashboard";

export default function CRBT() {
  const [mobile, setMobile] = useState("");
  const [activeTone, setActiveTone] = useState(null);

  const logout = () => {
    setMobile("");
    setActiveTone(null);
  };

  return (
    <Router>
      <Navbar mobile={mobile} logout={logout} />
      <Routes>
        <Route path="/" element={<Login setMobile={setMobile} />} />
        <Route path="/browse" element={<BrowseTones activeTone={activeTone} setActiveTone={setActiveTone} />} />
        <Route path="/dashboard" element={<Dashboard mobile={mobile} activeTone={activeTone} />} />
      </Routes>
    </Router>
  );
}

import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import NameGenerator from "./pages/NameGenerator";

export default function App() {
  return (
    <Router>
      <nav style={{ display: "flex", gap: "20px", justifyContent: "center", padding: "20px" }}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/generator">Name Generator</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/generator" element={<NameGenerator />} />
      </Routes>
    </Router>
  );
}
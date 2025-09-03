// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import OurProducts from "./pages/OurProducts"; 
import Clients from "./components/Clients/Clients";
import Contact from "./pages/Contact";
import OurTeam from "./pages/OurTeam";
import Infrastructure from "./pages/Infrastructure";
import QualityPolicy from "./pages/QualityPolicy";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} /> 
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<OurProducts />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/team" element={<OurTeam />} />
        <Route path="/infrastructure" element={<Infrastructure/>} />
        <Route path="/quality" element={<QualityPolicy/>} />
      {/* Add more routes as needed */}

      </Routes>
      <Footer />
    </Router>
  );
}

export default App;

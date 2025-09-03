// Navbar.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import Logo from '../../assets/logo1.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-[#e0f2ff] via-[#f8fafc] to-[#e0f2ff] text-gray-800 shadow-lg z-[9999]">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">

          {/* Logo with Home Link */}
          <Link to="/" className="flex items-center cursor-pointer">
            <img 
              src={Logo} 
              alt="Naxa-Auto-Tech" 
              className="h-24 w-auto object-contain"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 text-lg font-medium">
            <Link to="/" className="hover:text-blue-500 transition duration-300">Home</Link>
            <Link to="/about" className="hover:text-blue-500 transition duration-300">About Us</Link>
            <Link to="/quality" className="hover:text-blue-500 transition duration-300">Quality Policy</Link>
            <Link to="/products" className="hover:text-blue-500 transition duration-300">Our Products</Link>
            <Link to="/infrastructure" className="hover:text-blue-500 transition duration-300">Infrastructure</Link>
            {/* <Link to="/team" className="hover:text-blue-500 transition duration-300">Our Team</Link> */}
            <Link to="/contact" className="hover:text-blue-500 transition duration-300">Contact Us</Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="focus:outline-none"
            >
              {isOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-gradient-to-b from-[#e0f2ff] to-[#f8fafc] shadow-lg">
            <Link to="/" className="block px-4 py-2 hover:bg-blue-100 transition">Home</Link>
            <Link to="/about" className="block px-4 py-2 hover:bg-blue-100 transition">About Us</Link>
            <Link to="/quality" className="block px-4 py-2 hover:bg-blue-100 transition">Quality Policy</Link>
            <Link to="/products" className="block px-4 py-2 hover:bg-blue-100 transition">Our Products</Link>
            <Link to="/infrastructure" className="block px-4 py-2 hover:bg-blue-100 transition">Infrastructure</Link>
            <Link to="/team" className="block px-4 py-2 hover:bg-blue-100 transition">Our Team</Link>
            <Link to="/contact" className="block px-4 py-2 hover:bg-blue-100 transition">Contact Us</Link>
          </div>
        )}
      </nav>

      {/* 👇 Spacer div so that content starts below Navbar */}
      <div className="h-26"></div>
    </>
  );
};

export default Navbar;

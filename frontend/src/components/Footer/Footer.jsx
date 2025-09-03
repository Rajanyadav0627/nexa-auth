import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-indigo-800 text-white md:py-20 py-10 mt-12">
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-4">
        
        {/* Company Info */}
        <div>
          <h2 className="text-2xl font-bold mb-2">About Us</h2>
          <p className="text-gray-400">
             PHASE-03, HSIIDC, PLOT NO-92, SEC-09, Bawal, Haryana 123501
          </p>
          <p className="text-gray-400 mt-2">Phone: +917988159137</p>
          <br />
          <p className="text-gray-400">Email: info@engineers.in</p>

          <p className="text-gray-400 mt-2">monday to saturday (09:00 am to 05:30pm)</p>
        </div>

        {/* Useful Links */}
        <div>
          <h2 className="text-2xl font-bold mb-2">Useful Links</h2>
          <ul className="space-y-2">
            <li><a href="/infrastructure" className="hover:text-yellow-500">Infrastructure</a></li>
            <li><a href="/about" className="hover:text-yellow-500">About Us</a></li>
            <li><a href="/quality" className="hover:text-yellow-500">Why Us</a></li>
            <li><a href="/contact" className="hover:text-yellow-500">Contact Us</a></li>
          </ul>
        </div>

        {/* Extra / Social Media */}
        <div>
          <h2 className="text-2xl font-bold mb-2">Follow Us</h2>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-yellow-500">Facebook</a>
            <a href="#" className="hover:text-yellow-500">LinkedIn</a>
            <a href="#" className="hover:text-yellow-500">Instagram</a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-gray-500 mt-10 text-sm border-t border-gray-700 pt-4">
        &copy; {new Date().getFullYear()} Naxa-AutoTec Engineers. All Rights Reserved. | Designed by @Rajan-Yadav
      </div>
    </footer>
  );
};

export default Footer;

// src/pages/Infrastructure.jsx
import React from "react";

const Infrastructure = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900">Infrastructure</h1>
        <p className="mt-4 text-gray-600">
          Explore our manufacturing setup and capabilities here.
        </p>
      </div>

      {/* Manufacturing Setup */}
      <div className="bg-white shadow-md rounded-xl p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Manufacturing Setup</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li><strong>Spread Area:</strong> Over 4,000 Sq.ft.</li>
          <li>
            <strong>Machinery:</strong> VMC/HMC machines for hydraulic fixtures,
            including a VMC (AMS – MCV450).
          </li>
        </ul>
      </div>

      {/* About / Company */}
      <div className="bg-white shadow-md rounded-xl p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">About Nexa-Auto-Tech Engineers</h2>
        <p className="text-gray-700">
          Nexa-Auto-Tech specializes in Design & Manufacturing and Automation. Founded in 2012,
          we began with conventional machines to manufacture fixture spares for Sunbeam, growing
          rapidly in the Gurgaon region.
        </p>
      </div>

      {/* Products */}
      <div className="bg-white shadow-md rounded-xl p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Products</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>VMC Rotary Fixtures</li>
          <li>VMC Fixtures</li>
          <li>HMC Fixtures</li>
          <li>Various Components Covered</li>
        </ul>
      </div>

      {/* Contact Info & Working Hours */}
      <div className="bg-white shadow-md rounded-xl p-8 mb-12">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Visit Us</h2>
        <p className="text-gray-700 mb-2">
          <strong>Address:</strong> PHASE-03, HSIIDC, PLOT NO-92, SEC-09, Bawal, Haryana 123501 </p>
        <p className="text-gray-700">
          <strong>Working Hours:</strong> Mon–Sat: 9:00 am – 6:00 pm (Open all seven days)
        </p>
      </div>
    </div>
  );
};

export default Infrastructure;

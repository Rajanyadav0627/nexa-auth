// src/pages/OurTeam.jsx

import React from "react";

const OurTeam = () => (
  <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    {/* Header Section */}
    <div className="max-w-3xl mx-auto text-center mb-12">
      <h1 className="text-4xl font-bold text-gray-900">Our Team</h1>
      <p className="mt-4 text-gray-600">
        Meet our experienced leadership and learn about our journey at ASR Engineers.
      </p>
    </div>

    {/* Profile Card */}
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden">
      <div className="p-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">Director – Pardeep Berwal</h2>
        <p className="text-gray-700 mb-4">
          <strong>Qualification:</strong> Diploma in Mechanical Engineering from CR Polytechnic, Rohtak (1996–99)
        </p>
        <p className="text-gray-700 mb-4">
          <strong>Experience:</strong> About 15 years in Machine Shop Development across renowned firms including Kenmore Vikas, Continental Engines Ltd., Maxop Engg. Co. Pvt. Ltd., Endurance Technologies Pvt. Ltd., and Amzen Machines Pvt. Ltd.
        </p>
      </div>
    </div>

    {/* About the Company */}
    <div className="max-w-4xl mx-auto mt-12 bg-white rounded-xl shadow-md p-8">
      <h3 className="text-xl font-semibold text-gray-800 mb-3">About Nexa-Auto-Tech Engineers</h3>
      <p className="text-gray-700">
        Nexa-Auto-tech Engineers began its journey in 2012 in Gurgaon, working in Design & Manufacturing and Automation. Initially, we produced fixture spares for Sunbeam and have since grown into one of the fastest-growing engineering firms in the region.
      </p>
    </div>

    {/* Contact Info & Office Hours */}
    <div className="max-w-3xl mx-auto mt-12 bg-white rounded-xl shadow-md p-8 space-y-4">
      <p className="text-gray-700"><strong>Address:</strong>  PHASE-03, HSIIDC, PLOT NO-92, SEC-09, Bawal, Haryana 123501</p>
      <p className="text-gray-700"><strong>Working Hours:</strong> Mon – Sat: 10:00 am – 7:00 pm (Open all seven days)</p>
    </div>
  </div>
);

export default OurTeam;

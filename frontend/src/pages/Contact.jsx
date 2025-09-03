// src/pages/Contact.jsx
import React from 'react';

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Contact Us</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          We're here to help! Send us a message or reach out via the details below.
        </p>
      </div>

      {/* Content Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left: Form */}
        <div className="bg-white p-8 rounded-xl shadow-md">
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input type="text" placeholder="Your Name" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input type="email" placeholder="you@example.com" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Message</label>
              <textarea rows="4" placeholder="Your message…" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white font-medium py-2 rounded-lg hover:bg-blue-700 transition duration-300">Send Message</button>
          </form>
        </div>

        {/* Right: Contact Info + Map */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-xl shadow-md space-y-4">
            <div><strong>Owner Details:</strong> Arun Yadav</div>
            <div><strong>Address:</strong> PHASE-03, HSIIDC, PLOT NO-92, SEC-09, Bawal, Haryana 123501</div>
            <div><strong>Phone:</strong> +917988159137</div>
            <div><strong>Email:</strong> info@engineers.in</div>
            <div><strong>Working Hours:</strong> monday to saturday 09:00 am to 05:30pm</div>
          </div>
          <div className="overflow-hidden rounded-xl shadow-md">
            <iframe
              src="https://maps.google.com/maps?q=Gali%20No.–11%20Kadipur%20Industrial%20Area%20Gurgaon&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="300"
              frameBorder="0"
              className="border-0"
              allowFullScreen=""
              aria-hidden="false"
              tabIndex="0"
              title="Location Map"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

// src/pages/About.jsx
import React from "react";
import AboutImg from "../assets/images/about.jpg";
const About = () => {
  return (
    <div className="min-h-screen pt-24 bg-gray-50">
      {/* Hero Section */}
     <section className="bg-gradient-to-r from-orange-900 to-indigo-800 text-white py-16 md:py-20">
        <div className="container mx-auto px-6 text-center animate-fadeIn">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">About Us</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto">
            About Nexa-Auto-Tech Engineers
Nexa-Auto-tech Engineers began its journey in january 2021 in Gurgaon, working in Design & Manufacturing and Automation. Initially, we produced fixture spares for Sunbeam and have since grown into one of the fastest-growing engineering firms in the region.
          </p>
        </div>
      </section>
{/* <section className="bg-gradient-to-r from-blue-900 to-indigo-800 text-white py-16 md:py-20">
 */}
      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-3">Our Mission</h2>
              <p className="text-gray-700 leading-relaxed">

                To deliver high-quality engineering solutions while continuously
                innovating and improving processes. We aim to exceed customer
                expectations through precision, reliability, and expertise.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-3">Our Vision</h2>
              <p className="text-gray-700 leading-relaxed">

                To be a leading engineering company recognized globally for
                excellence, innovation, and sustainable solutions in the industry.
              </p>
            </div>
          </div>
          <div className="flex justify-center">
           <img
                src={AboutImg}
                alt="Naxa-Auto-Tech"
                className="rounded-xl shadow-2xl w-full max-w-lg lg:max-w-xl"

                />
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-gray-100 py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Quality", desc: "Ensuring the highest standards in every project we undertake." },
              { title: "Innovation", desc: "Continuously improving processes and implementing advanced technologies." },
              { title: "Integrity", desc: "Honest, transparent, and accountable in all business practices." },
            ].map((value, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-2"
              >
                <h3 className="text-xl font-semibold mb-2 text-blue-800">
{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

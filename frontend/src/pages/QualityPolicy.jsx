// src/pages/QualityPolicy.jsx
import React from "react";

const QualityPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900">Quality Policy</h1>
        <p className="mt-4 text-gray-600">
          We are committed to providing products and services that meet or
          exceed customer expectations, with a focus on continuous improvement.
        </p>
      </div>

      {/* Mission / Policy Statement */}
      <div className="bg-white shadow-md rounded-xl p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Our Commitment
        </h2>
        <p className="text-gray-700 leading-relaxed">
          At <strong>Nexa-Auto-tech</strong>, we strive to deliver the best
          quality in design, manufacturing, and automation solutions. We achieve
          this through:
        </p>
        <ul className="list-disc list-inside mt-4 space-y-2 text-gray-700">
          <li>Using advanced and reliable machinery (VMC/HMC setups).</li>
          <li>Strict adherence to global quality standards.</li>
          <li>Regular inspection and quality checks at every stage.</li>
          <li>Employee training and process improvement initiatives.</li>
        </ul>
      </div>

      {/* Objectives */}
      <div className="bg-white shadow-md rounded-xl p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Quality Objectives
        </h2>
        <ul className="list-decimal list-inside space-y-2 text-gray-700">
          <li>Enhance customer satisfaction by timely delivery.</li>
          <li>Ensure defect-free and reliable products.</li>
          <li>Maintain safe, eco-friendly, and efficient processes.</li>
          <li>Encourage innovation and continuous improvement.</li>
        </ul>
      </div>

      {/* Closing Note */}
      <div className="bg-white shadow-md rounded-xl p-8">
        <p className="text-gray-700 text-center italic">
          "Our goal is not just to meet standards, but to set new benchmarks in
          quality and reliability."
        </p>
      </div>
    </div>
  );
};

export default QualityPolicy;

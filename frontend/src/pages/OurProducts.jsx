// src/pages/OurProducts.jsx
import React from "react";
import OurBg from "../assets/images/Ourbg.jpg";

// Products dat
const products = [
  {
    id: 1,
    title: "Industrial Automation",
    img: "/images/products/automation.jpg",
    desc: "Cutting-edge automation solutions for industries.",
  },
  {
    id: 2,
    title: "Custom Machinery",
    img: "/images/products/conveyor.jpg",
    desc: "Tailor-made machines designed to optimize production.",
  },
  {
    id: 3,
    title: "Engineering Design",
    img: "/images/products/fabrication.jpg",
    desc: "Innovative designs backed by advanced CAD solutions.",
  },
  {
    id: 4,
    title: "Material Handling",
    img: "/images/products/material.jpg",
    desc: "High-quality material handling solutions for industries.",
  },
  {
    id: 5,
    title: "Precision Component P1",
    img: "/images/products/p1.jpg",
    desc: "High precision component manufacturing services.",
  },
  {
    id: 6,
    title: "Precision Component P2",
    img: "/images/products/p2.jpg",
    desc: "Reliable components built to last for industrial use.",
  },
  {
    id: 7,
    title: "Precision Component P3",
    img: "/images/products/p3.jpg",
    desc: "Durable and efficient industrial components.",
  },
  {
    id: 8,
    title: "Precision Component P4",
    img: "/images/products/p4.jpg",
    desc: "Custom solutions for various industrial needs.",
  },
  {
    id: 9,
    title: "Precision Component P5",
    img: "/images/products/p5.jpg",
    desc: "Optimized for performance and efficiency.",
  },
  {
    id: 10,
    title: "Precision Component P6",
    img: "/images/products/p6.jpg",
    desc: "Manufactured with strict quality standards.",
  },
  {
    id: 11,
    title: "Precision Component P7",
    img: "/images/products/p7.jpeg",
    desc: "Trusted by leading industries worldwide.",
  },
  {
    id: 12,
    title: "Precision Component P8",
    img: "/images/products/p8.jpg",
    desc: "Delivering excellence in every product.",
  },
  {
    id: 13,
    title: "Precision Component P9",
    img: "/images/products/p9.webp",
    desc: "Innovative designs for modern industries.",
  },
  {
    id: 14,
    title: "Precision Component P10",
    img: "/images/products/p10.jpg",
    desc: "Reliable, durable, and cost-effective.",
  },
  {
    id: 15,
    title: "Precision Component P12",
    img: "/images/products/p12.jpg",
    desc: "Engineered for unmatched precision.",
  },
];

const OurProducts = () => {
  return (
    <div className="min-h-screen pt-24 bg-gray-50">
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center text-white py-20 text-center"
        style={{ backgroundImage: `url(${OurBg})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div> {/* overlay */}
        <div className="relative z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
            Our Products
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Explore our wide range of engineering solutions crafted with precision
            and innovation.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-2"
              >
                <img
                  src={product.img}
                  alt={product.title}
                  className="w-full h-56 object-cover rounded-t-xl"
                />
                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-3">
                    {product.title}
                  </h3>
                  <p className="text-gray-600">{product.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurProducts;
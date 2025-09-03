// src/components/Products.jsx
import React from "react";
import { Link } from "react-router-dom";

const products = [
  {
    title: "Industrial Conveyor Systems",
    img: "/images/products/conp.jpg",
    desc: "airbeg cushion Folding conveyer (MFG BY NAXA AUTOTEC) Durable and efficient conveyor systems for multiple industries.",
  },
  {
    title: "Fiber Cutter Machine",
    img: "/images/products/fiber.webp",
    desc: "A fiber cutter machine is a specialized industrial machine designed to cut, shred, and granulate thin synthetic and plastic fibers into smaller, uniform pieces..",
  },
  {
    title: "Automation Solutions",
    img: "/images/products/automation.jpg",
    desc: "Smart automation to enhance productivity and reduce costsAutomation Systems And Solution is a company prompted by Experienced Professional with more than two decades of experience in the field of Industrial & Automation..",
  },
  {
    title: "Fabrication Works",
    img: "/images/products/fabrication.jpg",
    desc: "Fabrication is the construction of items from different parts using at least one of a range of processes and materials such as metal, laminates,",
  },
];

const Products = () => {
  return (
    <section className="py-20 bg-gray-50" id="products">
      <div className="container mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-4">Our Products</h2>
        <p className="text-gray-600 mb-12">
          Explore our wide range of engineering products and solutions.
        </p>

        {/* Product Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-md hover:shadow-2xl transition transform hover:-translate-y-2"
            >
              <img
                src={product.img}
                alt={product.title}
                className="rounded-t-xl h-48 w-full object-cover"
              />
              <div className="p-6 text-left">
                <h3 className="text-lg font-semibold mb-2">{product.title}</h3>
                <p className="text-gray-600 text-sm">{product.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12">
          <Link
            to="/products"
            className="px-6 py-3 bg-blue-900 text-white rounded-lg shadow hover:bg-blue-800 transition"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Products;

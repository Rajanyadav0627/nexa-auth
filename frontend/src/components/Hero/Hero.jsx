import React, { useState, useEffect } from "react";
import HeroImage from "../../assets/images/banner.jpg"; //  banner image
import HeroImage2 from "../../assets/images/banner2.jpg"; // Extra image for slideshow
import HeroImage3 from "../../assets/images/banner3.jpg"; // Extra image for slideshow

const Hero = () => {
  
  const images = [HeroImage, HeroImage2, HeroImage3]; 

  const [current, setCurrent] = useState(0);

  // Auto slide every 3sec
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

//   "relative w-full h-[90vh] md:h-screen flex items-center justify-center overflow-hidden mt-2 md:mt-4

  return (
    <section className="relative w-full h-[90vh] md:h-screen flex items-center justify-center overflow-hidden mt-2 md:mt-4">
      {/* Background Image */}
      <img
        src={images[current]}
        alt="Naxa-Auto-Tech Banner"
        className="absolute w-full h-full object-cover transition-all duration-700"
      />

      {/* Overlay */}
      <div className="absolute w-full h-full bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 md:px-16">
        <h1 className="text-4xl md:text-6xl font-bold text-blue-900 mb-4">
          Welcome to Naxa-AutoTec
        </h1>
        <p className="text-lg md:text-4xl text-blue-900 mb-6">
          Industrial Automation & Fixture Solutions
        </p>
        {/* <div className="flex flex-col md:flex-row justify-center gap-4">
          <button className="bg-yellow-500 text-white font-bold px-6 py-3 rounded hover:bg-yellow-600 transition">
            Learn More
          </button>
          <button className="bg-white text-gray-800 font-bold px-6 py-3 rounded hover:bg-gray-200 transition">
            Explore Products
          </button>
        </div> */}
      </div>

      {/* Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-8 top-1/2 -translate-y-1/2 text-white text-3xl z-20 cursor-pointer"
      >
        ‹
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-8 top-1/2 -translate-y-1/2 text-white text-3xl z-20 cursor-pointer" >
        ›
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20 cursor-pointer">
        {images.map((_, i) => (
          <div
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full cursor-pointer ${
              i === current ? "bg-blue-500" : "bg-white/70"
            }`}
          ></div>
        ))}
      </div>
    </section>
  );
};

export default Hero;

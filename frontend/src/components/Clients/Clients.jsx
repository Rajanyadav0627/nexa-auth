// src/components/Clients/Clients.jsx
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const clients = [
  { id: 1, img: "/images/Clients/ashi.png" },
  { id: 2, img: "/images/Clients/dhh.png" },
  { id: 3, img: "/images/Clients/srkk.png" },
  { id: 4, img: "/images/Clients/ssr.png" },
  { id: 5, img: "/images/Clients/tt.png" },
  { id: 6, img: "/images/Clients/zuba.png" },
];

const Clients = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1500,
    cssEase: "linear",
    centerMode: true,         // Center mode ON
    centerPadding: "0px",     // No extra side padding
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3, centerMode: true } },
      { breakpoint: 768, settings: { slidesToShow: 2, centerMode: true } },
      { breakpoint: 480, settings: { slidesToShow: 1, centerMode: true } },
    ],
  };

  return (
    <div className="py-12 bg-gray-100">
      <h2 className="text-4xl font-bold text-center mb-10">Our Clients</h2>
      <div className="max-w-6xl mx-auto"> {/* Limit width to center area */}
        <Slider {...settings}>
          {clients.map((client) => (
            <div key={client.id} className="flex justify-center">
              <img
                src={client.img}
                alt={`Client ${client.id}`}
                className="w-28 h-28 sm:w-32 sm:h-32 object-contain"
              />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Clients;

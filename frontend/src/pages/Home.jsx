import React from "react";
import Hero from "../components/Hero/Hero";
import About from "./About";
import Products from "../components/Products/Products";
import Clients from "../components/Clients/Clients";

const Home = () => {
  return (
    <div>
      <Hero />
      <About />
        <Products />
        <Clients />
    
    </div>
  );
};

export default Home;

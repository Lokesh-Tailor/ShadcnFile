import React from "react";
import HEROIMAGE from "../assets/image1.png";

function HeroSection() {
  return (
    <>
      <section className="relative w-full flex items-center justify-center ">
        {/* Background Image */}
        <img
          src={HEROIMAGE}
          alt="Hero"
          className=" w-full h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh] xl:h-[90vh]
          object-cover 
          brightness-75 -z-10"
        />

        {/* Overlay for readability */}
        <div className="absolute inset-0 rounded-lg"></div>

        {/* Text Overlay */}
        <h1
          className="
          absolute text-center text-white font-bold drop-shadow-lg
          px-4
          text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl
          max-w-[90%] md:max-w-3xl
        "
        >
          All-Time Best Dinner Recipes
        </h1>
      </section>
    </>
  );
}

export default HeroSection;

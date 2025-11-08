import React, { useEffect, useState } from "react";
import Hand from "../assets/Onehand.avif";

export default function GreatGames() {
  const [handOffset, setHandOffset] = useState(0);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let animationFrame;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Determine desired offset
      let targetOffset = handOffset;
      if (currentScrollY > lastScrollY) {
        // scrolling down → move left
        targetOffset = Math.max(handOffset - 10, -20);
      } else {
        // scrolling up → move right
        targetOffset = Math.min(handOffset + 10, 20);
      }

      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        setHandOffset(targetOffset);
      });

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(animationFrame);
    };
  }, [handOffset]);

  return (
    <section className="w-full bg-[#E7F0FF] pt-16 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 relative">

        {/* Section Title */}
        <p className="text-black text-2xl font-bold mb-4 animate-slide-left">
          Come Work at Zozzo!
        </p>

        <h1 className="text-[38px] lg:text-[56px] font-semibold leading-tight text-black animate-slide-left">
          Great People Make{" "}
          <span className="bg-purple-600 text-white px-6 py-2 rounded-full inline-block mt-2">
            Great Games.
          </span>
          <br />
          Explore our Available Opportunities
        </h1>

        <button className="mt-6 px-8 py-4 bg-[#002D62] hover:bg-purple-600 text-white font-semibold text-lg rounded-full transition animate-slide-left">
          See Openings
        </button>

        {/* Images Container */}
        <div className="relative mt-12 flex flex-col lg:flex-row items-center justify-between">

          {/* Team Image */}
          <img
            src="https://static.wixstatic.com/media/c837a6_1441993eb87d488cbea3a112e69ad4e8~mv2.jpg/v1/crop/x_154,y_166,w_3528,h_1829/fill/w_1266,h_652,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/shutterstock_1158413044.jpg"
            alt="Team working"
            className="rounded-[32px] w-full max-w-[620px] shadow-xl animate-slide-left"
          />

          {/* Hand Image – smooth left/right on scroll */}
          <img
            src={Hand}
            alt="3D pointing hand"
            className="hidden lg:block max-w-[1500px] absolute top-[-350px] pointer-events-none select-none transition-all duration-300 ease-out"
            style={{ right: `${-200 + handOffset}px` }}
          />

        </div>
      </div>
    </section>
  );
}

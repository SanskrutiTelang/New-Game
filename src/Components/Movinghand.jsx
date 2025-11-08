import React, { useEffect, useState } from "react";

export default function MovingHand() {
  const [offsetX, setOffsetX] = useState(0);
  const STEP = 15;      // bigger step per scroll 
  const MAX_OFFSET = 40; // maximum left/right 

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY) {
        // Scroll down → move right
        setOffsetX((prev) => Math.min(prev + STEP, MAX_OFFSET));
      } else if (currentScrollY < lastScrollY) {
        // Scroll up → move left
        setOffsetX((prev) => Math.max(prev - STEP, -MAX_OFFSET));
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#eaf2ff] flex items-center justify-center overflow-hidden">
      
      {/* Left image */}
      <div className="absolute top-16 left-24 bg-white rounded-3xl shadow-lg flex items-center gap-4 px-6 py-4">
        <img
          src="https://static.wixstatic.com/media/c837a6_8d72517e367744fcaa97095da5cc7469~mv2.jpg/v1/crop/x_2281,y_318,w_1050,h_1046/fill/w_152,h_152,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/shutterstock_1712585089.jpg"
          alt="Feed the Cat"
          className="w-24 h-24 rounded-2xl p-2 border border-gray-300 shadow-md rounded-4xl"
        />
        <div>
          <h3 className="text-xl font-semibold text-gray-900">Feed the Cat</h3>
          <p className="text-black text-sm">Casual</p>
        </div>
      </div>

      {/* Right image */}
      <div className="absolute top-16 right-24 bg-white rounded-3xl shadow-lg flex items-center gap-4 px-6 py-4">
        <img
          src="https://static.wixstatic.com/media/c837a6_513ff44812d648eba822f0cc33f3f0a3~mv2.jpg/v1/crop/x_1662,y_732,w_1224,h_1227/fill/w_152,h_152,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/shutterstock_1272551713.jpg"
          alt="Ripple Delete"
          className="w-24 h-24 rounded-2xl p-2 border border-gray-300 shadow-md rounded-4xl"
        />
        <div>
          <h3 className="text-xl font-semibold text-gray-900">Ripple Delete</h3>
          <p className="text-black text-sm">Adventure</p>
        </div>
      </div>

      {/* Hand image - nudges more left/right on scroll */}
      <div
        className="flex justify-center items-center w-full overflow-hidden transition-transform duration-200"
        style={{ transform: `translateX(${offsetX}px)` }}
      >
        <img
          src="https://static.wixstatic.com/media/c837a6_3ae7699ada04427a9f0cbb6ad651a310~mv2.png/v1/fill/w_1470,h_1313,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/c837a6_3ae7699ada04427a9f0cbb6ad651a310~mv2.png"
          alt="Movinghand"
          className="w-full h-auto object-contain drop-shadow-2xl"
        />
      </div>
    </div>
  );
}

import React from "react";

export default function ExploreOurGames() {
  return (
    <div className="bg-[#e9f0ff] min-h-screen flex flex-col items-center justify-center text-center relative overflow-hidden">
      {/* Content */}
      <div className="flex flex-col items-center space-y-6 z-10 animate-slide-up">
        <div className="flex items-center space-x-4">
          <button className="bg-purple-600 text-white text-4xl px-8 py-3 rounded-full font-medium shadow-md hover:shadow-lg transition">
            Explore
          </button>
          <h1 className="text-4xl md:text-5xl font-semibold text-black">
            Our Games
          </h1>
        </div>

        <p className="text-black text-lg max-w-3xl px-6 leading-relaxed">
          I'm a paragraph. Click here to add your own text and edit me.It’s easy. 
          <br/>
          Just click “Edit Text” or double click me to add your own content and make changes to the font.
        </p>
      </div>

      {/* Bell Image */}
      <div className="absolute right-80 top-0 w-64 h-64 animate-slide-right">
        <img
          src="https://static.wixstatic.com/media/c837a6_544efa196bae4e9291236627485cc461~mv2.png/v1/fill/w_330,h_396,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/3D_Shape_5.png"
          alt="Bell"
          className="w-full h-full object-contain"
        />
      </div>
    </div>
  );
}
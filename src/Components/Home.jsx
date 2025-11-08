import React from "react";

const Home = () => {
  return (
    <div className="w-full min-h-screen flex flex-col justify-center items-center px-8 py-10 bg-[#eaf1fe]">
      {/*Jump on section*/}
      <div className="flex items-center space-x-4 bg-white rounded-2xl shadow-md px-8 py-7 mb-30 animate-slide-in-left">
        <img
          src="https://static.wixstatic.com/media/c837a6_41724d9109664bdda543ce0e7926e812~mv2.jpg/v1/crop/x_1252,y_167,w_2454,h_2419/fill/w_152,h_152,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/shutterstock_1559802200.jpg"
          alt="Jump On"
          className="w-24 h-24 rounded-2xl object-cover p-2 border border-gray-300 shadow-md rounded-4xl"/>
        <div>
          <p className="text-2xl font-bold text-black">Jump On</p>
          <p className="text-sm text-gray-600">Strategy</p>
        </div>
      </div>

      <div className="absolute left-30 top-1/3">
        <img
          src="https://static.wixstatic.com/media/c837a6_ab3da90e0e2f46cf8f0d6c0f65f59bbf~mv2.png/v1/fill/w_300,h_296,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/3D_Shape_2.png"
          alt="plus"
          className="w-40 h-40 animate-slide-from-top"/>
      </div>

      <div className="absolute right-30 top-1/3">
        <img
          src="https://static.wixstatic.com/media/c837a6_e0a33a21d20c48389cae5cd3683ad415~mv2.png/v1/fill/w_300,h_298,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/3D_Shape_4.png"
          alt="ring"
          className="w-40 h-40 animate-slide-from-bottom"/>
      </div>

      {/* Text section */}
      <div className="text-center">
        <p className="text-4xl md:text-7xl font-bold text-black mb-4 inline-block">By Gamers,</p>
        <p className="text-4xl md:text-7xl font-bold text-white bg-purple-600 rounded-full inline-block px-7 py-4 mb-6">For Gamers</p>
        <h2 className="text-2xl md:text-3xl text-black">Creating the Very Best in Mobile Gaming</h2>
      </div>
    </div>
  );
};

export default Home;
import React from "react";

const Navbar = () => {
  return (
    <header className="flex justify-between items-center px-8 py-4 bg-[#eaf1fe]">
      {/* Logo */}
      <div className="flex items-center space-x-2 bg-white rounded-2xl shadow-md px-4 py-5">
        <img
          src="https://static.wixstatic.com/media/c837a6_dfac15e6013240189492d9916e3dc8bf~mv2.png/v1/fill/w_60,h_60,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/3D_Shape_1.png"
          alt=""
          className="w-8 h-8"/>
        <span className="text-lg font-bold text-black">Zozzo Games</span>
      </div>

      {/* Right navigation bar */}
      <nav className="flex space-x-8">
        <a href="#" className="font-semibold text-purple-600">Home</a>
        <a href="#" className="font-semibold text-black hover:text-purple-600 transition-colors">Games</a>
        <a href="#" className="font-semibold text-black hover:text-purple-600 transition-colors">Careers</a>
        <a href="#" className="font-semibold text-black hover:text-purple-600 transition-colors">About</a>
        <a href="#" className="font-semibold text-black hover:text-purple-600 transition-colors">Contact</a>
      </nav>
    </header>
    
  );
};

export default Navbar;
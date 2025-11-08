import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#e8f1ff] text-black px-10 lg:px-24 py-16 border-t border-gray-300">

         {/* Logo at top */}
      <div className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-2xl shadow-md mb-10">
        <img
          src="https://static.wixstatic.com/media/c837a6_dfac15e6013240189492d9916e3dc8bf~mv2.png/v1/fill/w_60,h_60,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/3D_Shape_1.png"
          alt="Zozzo Games Logo"
          className="h-14"
        />
        <h1 className="text-2xl font-semibold text-black">Zozzo Games</h1>
      </div>

      {/* Main Title */}
      <h2 className="text-3xl lg:text-4xl font-semibold mb-8">
        Creating the Very Best in Mobile Gaming
      </h2>

      {/* Divider line */}
      <hr className="border-gray-400 mb-12" />

      {/* Footer content grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-15">

        {/* Contact section */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Contact</h3>
          <p className="mb-2">info@mysite.com</p>
          <p className="mb-2">Tel: 123-456-7890</p>
          <p className="mb-2">500 Terry Francine St.</p>
          <p>San Francisco, CA 94158</p>
        </div>

        {/* Newsletter section */}
        <div>
          <h3 className="font-semibold text-lg mb-4">
            Subscribe for News and Updates
          </h3>

          <form className="flex flex-col md:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email here *"
              className="border rounded-xl px-4 py-3 w-full transition 
                          bg-[#e8f1ff] hover:bg-white focus:bg-white focus:outline-purple-600"
            />
            <button className="bg-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-purple-700 transition">
              Subscribe
            </button>
          </form>
        </div>

        {/* Menu section */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Menu</h3>
          <ul className="space-y-2">
            <li>Games</li>
            <li>Careers</li>
            <li>About</li>
            <li>Contact</li>
            <li>Accessibility</li>
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
            <li>Shipping Policy</li>
            <li>Refund Policy</li>
          </ul>
        </div>

        {/* Socialmedia section */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Social</h3>
          <ul className="space-y-2">
            <li>Discord</li>
            <li>Twitch</li>
            <li>Facebook</li>
            <li>Youtube</li>
            <li>Twitter</li>
            <li>LinkedIn</li>
          </ul>
        </div>
      </div>

      <div className="flex gap-6 mt-12">
        <img
          src="https://static.wixstatic.com/media/3e41b8_a0bf062897f64090b91f438ce6bf69ba~mv2.png/v1/fill/w_202,h_60,al_c,lg_1,q_85,enc_avif,quality_auto/apple.png"
          alt="Download on App Store"
          className="h-12"
        />

        <img
          src="https://static.wixstatic.com/media/3e41b8_c7dfb607579c44039e9f8c2610f15d3d~mv2.png/v1/fill/w_202,h_60,al_c,lg_1,q_85,enc_avif,quality_auto/Google.png"
          alt="Get it on Google Play"
          className="h-12"
        />
      </div>

      {/* Copyright */}
      <p className="text-sm text-gray-600 mt-10">
        © 2025 by Zozzo Games. Powered and secured by Wix
      </p>
    </footer>
  );
} 
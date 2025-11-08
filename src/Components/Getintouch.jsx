import React from "react";

export default function GetInTouch() {
  return (
    <>
      {/* TOP SECTION WITH BACKGROUND */}
      <section
        className="relative w-full h-screen flex items-end justify-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            `url("https://static.wixstatic.com/media/c837a6_46abf0a8171f47748472c8ecf2b19363~mv2.jpg/v1/fill/w_1225,h_1125,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/c837a6_46abf0a8171f47748472c8ecf2b19363~mv2.jpg")`,
          backgroundAttachment: "fixed",
        }}
      >
        {/* Blur Overlay */}
        <div className="absolute inset-0 bg-purple-700 opacity-70 z-0"></div>

        {/* About Zozzo Games */}
        <div className="absolute top-6 left-6 z-20 mt-10 lg:pl-20"> 
          <span className="text-white text-2xl md:text-2xl font-bold tracking-wide">
            About Zozzo Games
              </span>
              </div>
              <div className="absolute top-6 left-6 z-20 mt-20 lg:pl-20">
                <h1 className="text-white text-3xl md:text-6xl font-medium leading-tight drop-shadow-xl">
                  Creating Interactive Mobile <br/> Games Played Across the Globe 
                  </h1>
                  <button className="mt-8 px-8 py-5 bg-white text-black font-semibold rounded-full shadow-lg hover:scale-105 transition">
                    Learn More
                      </button>
                  </div>

        {/* ✅ HALF OUTSIDE SECTION */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 z-10 
  w-full max-w-[1200px] flex flex-col lg:flex-row items-center justify-between gap-10 px-10">

          {/* ROBOT IMAGE */}
          <img
            src="https://static.wixstatic.com/media/c837a6_5227e850a6934cee9e23e6e8056c8847~mv2.png/v1/fill/w_644,h_596,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/shutterstock_1987145684.png"
            className="w-60 md:w-72 lg:w-96 animate-slide-up"
            alt="Robot"
          />

          {/* GET IN TOUCH FORM */}
          <div className="w-full max-w-lg bg-white p-10 rounded-[30px] shadow-2xl animate-slide-left">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Get in Touch</h2>
            <p className="text-gray-600 mb-6">
              I'm a paragraph. Click here to add your own text and edit me.
            </p>

            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <input className="border rounded-lg p-3" type="text" placeholder="First Name *" />
                <input className="border rounded-lg p-3" type="text" placeholder="Last Name *" />
              </div>

              <input className="w-full border rounded-lg p-3" type="email" placeholder="Email *" />
              <input className="w-full border rounded-lg p-3" type="text" placeholder="Subject" />
              <textarea className="w-full border rounded-lg p-3 h-28" placeholder="Message"></textarea>

              <label className="flex items-center gap-2 text-sm text-gray-600">
                <input type="checkbox" /> Yes, subscribe me to your newsletter.
              </label>

              <button className="w-full bg-indigo-900 text-white py-3 rounded-full font-semibold hover:bg-indigo-950 transition">
                Submit
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* BLANK AREA WHERE HALF OF THE CARD OVERLAPS */}
      <section className="w-full h-[50vh] bg-[#eaf2fc]"></section>
    </>
  );
}
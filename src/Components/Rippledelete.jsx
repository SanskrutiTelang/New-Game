import React from "react";

export default function RippleDelete() {
  return (
    <div className="px-20 bg-[#eaf1fe]">
      <section
        className="relative flex flex-col md:flex-row items-center justify-start min-h-screen bg-cover bg-center px-6"
        style={{
          backgroundImage:
            "url('https://static.wixstatic.com/media/c837a6_3872b12d9be04bfeaa505b66a0575d60~mv2.jpg/v1/fill/w_1225,h_850,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/c837a6_3872b12d9be04bfeaa505b66a0575d60~mv2.jpg')",
        }}
      >
        {/*white container*/}
        <div className="bg-white backdrop-blur-md rounded-3xl shadow-2xl flex flex-col md:flex-row items-center gap-5 p-5 m-4 max-w-3xl md:w-auto animate-slide-left">

          {/* Left section */}
          <div className="flex flex-col gap-4 text-center md:text-left max-w-md">
            {/*App icon and title*/}
            <div className="flex items-center justify-center md:justify-start gap-4">
              <img
                src="https://static.wixstatic.com/media/c837a6_513ff44812d648eba822f0cc33f3f0a3~mv2.jpg/v1/crop/x_1662,y_732,w_1224,h_1227/fill/w_152,h_152,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/shutterstock_1272551713.jpg"
                alt="Game icon"
                className="w-24 h-24 rounded-2xl p-2 border border-gray-300 shadow-md rounded-4xl"
              />
            </div>
            <div className="flex flex-col text-center md:text-left">
              <h2 className="text-2xl font-bold text-black">Ripple Delete</h2>
              <p className="text-black text-sm">Strategy</p>
            </div>


            {/* Paragraph */}
            <p className="text-black text-lg leading-relaxed">
              I'm a paragraph. Click here to add your own text and edit me. I’m a
              great place for you to tell a story and let your users know a little
              more about you.
            </p>

            {/* App Store Buttons */}
            <div className="flex justify-center md:justify-start gap-4 mt-2">
              <img
                src="https://static.wixstatic.com/media/3e41b8_a0bf062897f64090b91f438ce6bf69ba~mv2.png/v1/fill/w_202,h_60,al_c,lg_1,q_85,enc_avif,quality_auto/apple.png"
                alt="App Store"
                className="h-12 cursor-pointer hover:scale-105 transition"
              />
              <img
                src="https://static.wixstatic.com/media/3e41b8_c7dfb607579c44039e9f8c2610f15d3d~mv2.png/v1/fill/w_202,h_60,al_c,lg_1,q_85,enc_avif,quality_auto/Google.png"
                alt="Google Play"
                className="h-12 cursor-pointer hover:scale-105 transition"
              />
            </div>
          </div>

          {/* Right section (phone with image inside) */}
          <div className="md:w-1/2 flex justify-center relative">
            <div className="relative">
              {/* Phone image */}
              <img
                src="https://static.wixstatic.com/media/c837a6_db2b0bc048914b73b57cdb0bcc3e6418~mv2.png/v1/fill/w_372,h_744,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/shutterstock_1491815687.png"
                alt="Phone frame"
                className="w-60 md:w-72"
              />

              {/* Image inside the phone */}
              <img
                src="https://static.wixstatic.com/media/c837a6_b0607a3b4993466a908c5760531c1f4a~mv2.jpg/v1/fill/w_334,h_712,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Ripple%20Delete.jpg"
                alt="Ripple delete image"
                className="absolute top-[2%] left-[5%] w-[90%] h-[96%] object-cover rounded-2xl"
              />
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
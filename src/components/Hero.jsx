import React from "react";
import { FaWhatsapp } from "react-icons/fa";
const Hero = () => {
  return (
    <section className="relative flex items-center justify-center overflow-hidden">
      <div className="flex flex-col lg:flex-row-reverse items-center gap-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-12">
        {/* Image */}
        <div className="w-full lg:w-1/2 flex justify-center order-1 lg:order-1">
          <img
            src="./pic.jpeg"
            alt="Profile"
            className="rounded-full border-4 border-gray-700 w-64 sm:w-80 md:w-96 shadow-[0_0_10px_rgba(59,130,246,0.8)]"
          />
        </div>

        {/* Content */}
        <div
          className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left mt-6 lg:mt-[-2rem] order-2 lg:order-2"
          data-aos="fade-right"
          data-aos-duration="1000"
        >
          <h1 className="text-6xl mb-4 mt-6 sm:text-5xl lg:text-6xl font-extrabold bg-gradient-to-b from-purple-600 to-blue-100 bg-clip-text text-transparent tracking-tight sm:mb-2">
            M. Abdullah Jamal
          </h1>

          <p className="text-lg sm:text-xl lg:text-2xl font-semibold bg-gradient-to-b from-purple-400 to-blue-400 bg-clip-text text-transparent mb-4">
            Guest Posting | SEO | QuickBooks Online | Web Development
          </p>

          <p className="text-base text-gray-200 leading-relaxed font-light">
            Hi, I’m <span className="font-bold">M. Abdullah Jamal</span>, a
            skilled Web Developer and Guest Posting Expert. I specialize in SEO
            to boost website rankings and drive traffic. I’m also proficient in
            QuickBooks for smooth business management. I deliver fast, reliable,
            and high-quality services to help grow your business.
          </p>
          
        </div>
        
      </div>
      <a
        href="https://wa.me/message/VC3B4UX3ADZEM1"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#25D366] text-white p-4 rounded-full inline-flex items-center justify-center text-3xl shadow-[0_0_25px_rgba(37,211,102,0.7)] hover:bg-[#1DA851] transition-colors duration-300 fixed bottom-10 right-5 z-50"
      >
        <FaWhatsapp />
      </a>
    </section>
  );
};

export default Hero;

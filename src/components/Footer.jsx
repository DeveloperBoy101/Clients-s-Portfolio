import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";

const Footer = () => {
  return (
    <>
      <hr
        className="my-12 border-t border-purple-500/30 w-3/4 mx-auto"
        data-aos="fade-up"
      />

      <footer
        className="py-16 px-6 lg:px-12 text-center"
        data-aos="fade-up"
        data-aos-duration="1200"
        id="Footer"
      >
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center">
          <div
            className="flex-shrink-0 mb-6"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <img
              src="./logo1.png"
              alt="Logo"
              className="sm:w-28 w-24 drop-shadow-[0_0_20px_rgba(139,92,246,0.8)]"
            />
          </div>

          <h2
            className="text-4xl sm:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400 drop-shadow-md mb-4"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            Let’s Talk With Me!
          </h2>

          <p
            className="max-w-2xl text-sm text-gray-400 leading-relaxed mb-10"
            data-aos="fade-up"
            data-aos-delay="600"
          >
            I’m always open to collaborations, projects, or just a friendly
            chat. Let’s create something impactful together and connected with
            me at {" "}
            <span className="font-bold">linksbunnyofficial@gmail.com</span>
          </p>

          <div
            className="flex space-x-6 mb-10"
            data-aos="fade-up"
            data-aos-delay="800"
          >
            <a
              href="https://wa.me/message/VC3B4UX3ADZEM1"
              className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-600/40 hover:scale-110 transition duration-300"
              aria-label="YouTube"
            >
              <FaWhatsapp className="w-6 h-6" />
            </a>
            <a
              href="https://www.facebook.com/share/19mbi8xJCx"
              className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 text-white shadow-lg shadow-blue-600/40 hover:scale-110 transition duration-300"
              aria-label="Facebook"
            >
              <FaFacebookF className="w-6 h-6" />
            </a>
            <a
              href="https://www.instagram.com/linksbunnyofficial/"
              className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 text-white shadow-lg shadow-pink-600/40 hover:scale-110 transition duration-300"
              aria-label="Instagram"
            >
              <FaInstagram className="w-6 h-6" />
            </a>
          </div>

          <hr
            className="my-8 border-t border-purple-500/30 w-3/4 mx-auto"
            data-aos="fade-up"
            data-aos-delay="1000"
          />

          <p
            className="text-xs text-gray-400"
            data-aos="fade-up"
            data-aos-delay="1200"
          >
            © 2025{" "}
            <span className="text-purple-400 font-bold">
              Muhammad Abdullah Jamal
            </span>{" "}
            | All Rights Reserved.
          </p>
        </div>
      </footer>
    </>
  );
};

export default Footer;

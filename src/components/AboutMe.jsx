import React from "react";
import { motion } from "framer-motion";

const AboutMe = () => {
  return (
    <div
      id="About"
      className="flex justify-center items-center min-h-screen p-4 sm:p-8"
    >
      <div className="p-6 sm:p-12 max-w-6xl w-full flex flex-col lg:flex-row items-center justify-center gap-24">
        {/* Left Image */}
        <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-[10px_100px/120px] overflow-hidden border-4 border-purple-800/50 shadow-[0_0_30px_rgba(147,51,234,0.8)]">
          <img
            src="./Aboutme.jpeg"
            alt="A portrait"
            className="w-full  h-full object-cover"
          />
        </div>

        {/* Right Content with Animation */}
        <motion.div
          className="max-w-xl text-center lg:text-left text-white space-y-6"
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-purple-600 drop-shadow-md">
            Bit About Me
          </h2>
          <p className="text-base text-gray-200 leading-relaxed font-light">
            With expertise in modern web development, I create scalable and
            user-friendly digital solutions. I offer powerful guest posting and
            SEO strategies to boost online presence and brand authority. From
            e-commerce stores to business automation. I deliver is both
            effective and future-ready. I work closely with clients to
            understand their goals and transform ideas into impactful solutions.
            Through customized e-commerce strategies. My trading expertise
            allows me to identify opportunities while minimizing financial
            risks. With QuickBooks integration, I simplify accounting so
            businesses can focus on scaling.
          </p>
          <button className="inline-flex items-center justify-center px-8 py-3 text-base font-semibold text-white bg-gradient-to-r from-orange-500 to-pink-500 rounded-full shadow-lg hover:from-orange-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105">
            Visit My LMS
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutMe;

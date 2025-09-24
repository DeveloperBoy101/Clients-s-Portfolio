import React from "react";
import { FaLaptop, FaHeart } from "react-icons/fa";
import { MdMessage } from "react-icons/md";

const Dealings = () => {
  return (
    <>
      <div className="text-center mb-12">
        <h2
          className="text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-purple-600 drop-shadow-lg"
          data-aos="fade-up"
        >
          Our Dedications
        </h2>
        <p
          className="mt-4 text-sm text-gray-400"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Our dedications give us a huge positive response
        </p>
      </div>

      <div className="bg-purple-700/10 mx-6 sm:mx-12 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-8 py-12 px-6">
        {/* Card 1 */}
        <div
          className="text-center p-6 rounded-xl hover:scale-105 transition-transform duration-300"
          data-aos="fade-up"
        >
          <FaLaptop className="text-5xl text-purple-500 mb-4 mx-auto" />
          <h2 className="font-extrabold text-3xl bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-purple-200">
            170+ Projects
          </h2>
          <p className="font-medium bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-purple-200">
            Delivered
          </p>
        </div>

        {/* Card 2 */}
        <div
          className="text-center p-6 rounded-xl hover:scale-105 transition-transform duration-300"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <MdMessage className="text-5xl text-blue-300 mb-4 mx-auto" />
          <h2 className="font-extrabold text-3xl bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-purple-200">
            150+ Happy
          </h2>
          <p className="font-medium bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-purple-200">
            Customers
          </p>
        </div>

        {/* Card 3 */}
        <div
          className="text-center p-6 rounded-xl hover:scale-105 transition-transform duration-300"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <FaHeart className="text-5xl text-pink-500 mb-4 mx-auto" />
          <h2 className="font-extrabold text-3xl bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-purple-200">
            120+ Lovely
          </h2>
          <p className="font-medium bg-clip-text text-transparent bg-gradient-to-r from-blue-100 to-purple-200">
            Feedbacks
          </p>
        </div>
      </div>
    </>
  );
};

export default Dealings;

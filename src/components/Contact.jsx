import React from "react";

const Contact = () => {
  return (
    <div id="Contact" className="px-6 lg:px-32">
      {/* Heading */}
      <div className="text-center mb-10" data-aos="fade-up">
        <h2 className="text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-purple-600 drop-shadow-md">
          Contact With Us
        </h2>

        <p className="text-sm text-gray-500 max-w-lg mx-auto mt-3">
          Ready to make a Move? Let's Build Your Future Together.
        </p>
      </div>

      {/* Contact Form */}
      <div className="max-w-2xl mx-auto transparent p-8 rounded-lg">
        <form>
          {/* Name & Email side by side */}
          <div className="flex flex-col sm:flex-row gap-6">
            {/* Name Field */}
            <div
              className="flex-1"
              data-aos="fade-right"
              data-aos-duration="1000"
            >
              <label className="block text-gray-300 font-medium">Name*</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full px-4 py-2 mt-2 border border-purple-500 bg-gray-500/40 outline-none rounded-md"
              />
            </div>

            {/* Email Field */}
            <div
              className="flex-1"
              data-aos="fade-left"
              data-aos-duration="1000"
              data-aos-delay="200"
            >
              <label className="block text-gray-300 font-medium">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 mt-2 border border-purple-600 bg-gray-500/40 outline-none rounded-md"
              />
            </div>
          </div>

          {/* Message Field */}
          <div className="mt-6" data-aos="fade-up" data-aos-duration="1000">
            <label className="block text-gray-300 font-medium">Message*</label>
            <textarea
              rows="8"
              placeholder="Connect with us..."
              className="w-full px-4 py-2 mt-2 border border-purple-600 bg-gray-500/40 outline-none rounded-md"
            ></textarea>
          </div>

          {/* Submit Button */}
          <div
            className="flex justify-center mt-6"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            <button
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-slate-200 px-6 py-2 rounded-lg shadow-lg shadow-purple-800/40 
        transition-all duration-500 ease-in-out transform hover:scale-105 hover:shadow-blue-800/50 
        hover:from-blue-500 hover:to-purple-500"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;

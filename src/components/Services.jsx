import React from "react";
import {
  FaPenNib,
  FaSearch,
  FaCode,
  FaBook,
  FaChartLine,
  FaFileAlt,
  FaDraftingCompass,
  FaShoppingCart,
  FaLaptop,
} from "react-icons/fa";

const services = [
  {
    service: "Guest Posting",
    description:
      "Write and publish articles on high-authority websites to build quality backlinks, improve brand credibility, and increase online visibility.",
    icon: <FaPenNib className="w-8 h-8 text-white" />,
  },
  {
    service: "SEO",
    description:
      "Optimize your website to rank higher on search engines, drive targeted organic traffic, and improve overall online presence.",
    icon: <FaSearch className="w-8 h-8 text-blue-500" />,
  },
  {
    service: "Web Development",
    description:
      "Create and maintain responsive, modern websites and web applications tailored to your business needs and user experience.",
    icon: <FaCode className="w-8 h-8 text-green-500" />,
  },
  {
    service: "QuickBooks Online",
    description:
      "Provide professional bookkeeping and accounting services, manage finances efficiently, and ensure accurate business reporting using QuickBooks Online.",
    icon: <FaBook className="w-8 h-8 text-yellow-500" />,
  },
  {
    service: "Trading",
    description:
      "Buy and sell financial instruments like stocks, cryptocurrencies, and currencies to maximize profit opportunities and manage risk.",
    icon: <FaChartLine className="w-8 h-8 text-red-500" />,
  },
  {
    service: "Assignment & Resume Builder",
    description:
      "Craft high-quality academic assignments and professional resumes that help you excel in education and career opportunities.",
    icon: <FaFileAlt className="w-8 h-8 text-pink-500" />,
  },
  {
    service: "Logo Maker and Designing",
    description:
      "Design unique and professional logos that represent your brand identity and help your business stand out.",
    icon: <FaDraftingCompass className="w-8 h-8 text-indigo-500" />,
  },
  {
    service: "E-commerce Shopify",
    description:
      "Set up and manage online stores on Shopify, including product listings, payment integration, and user-friendly design.",
    icon: <FaShoppingCart className="w-8 h-8 text-orange-500" />,
  },
  {
    service: "Online Application Services",
    description:
      "Assist clients with completing online applications for jobs, courses, and other services efficiently and accurately.",
    icon: <FaLaptop className="w-8 h-8 text-teal-500" />,
  },
];

const Services = () => {
  return (
    <section className="py-16 text-white">
      <div id="Services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="text-center mb-16" data-aos="fade-up">
          <h1 className="text-4xl font-bold text-gray-200 sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-b from-blue-300 to-purple-600">
            My Best Services
          </h1>
          <p className="mt-4 text-sm text-gray-600">
            Professional solutions for all your needs
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item, index) => (
            <div
              key={index}
              className="group relative bg-gray-800/20 backdrop-blur-md p-6 rounded-xl shadow-lg font-light transition-all duration-300 transform hover:scale-105"
              data-aos="fade-up"
              data-aos-delay={index * 200}
              data-aos-duration="800"
            >
              <div className="absolute inset-0 rounded-xl border border-transparent group-hover:border-gray-500 transition-all duration-300"></div>

              {/* Using a pseudo-element for the border effect */}
              {/* This is a more complex but smoother approach */}
              <div className="absolute inset-0 rounded-xl border-[5px] border-transparent group-hover:border-purple-600 transition-all duration-400 ease-in-out"></div>
              
              <div className="relative z-10">
                <div className="mb-4 flex flex-col justify-center items-center">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-center">
                  {item.service}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed text-center">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
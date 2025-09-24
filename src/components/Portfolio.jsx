import React from "react";
import projects from "../assets/assets.js"; // Adjust path as needed

const Portfolio = () => {
  return (
    <div
      id="Portfolio"
      className="min-h-screen py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h1 className="text-4xl font-bold text-gray-200 sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-b from-blue-300 to-purple-600">
            Our Projects
          </h1>

          <p className="mt-4 text-sm text-gray-600">
            Professional solutions for all your needs
          </p>

          <p className="text-sm text-gray-400 leading-relaxed  mt-3 font-light">
            In my journey, I have worked on diverse projects ranging from modern
            Web Development and E-Commerce store setups to SEO and Guest Posting
            campaigns that built strong digital presence. I have also delivered
            QuickBooks Online automation solutions to simplify accounting, and
            explored Forex Trading strategies for financial growth. Each project
            reflects my focus on innovation, efficiency, and real-world impact,
            helping businesses and individuals achieve their goals.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="bg-black/30 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
              data-aos="fade-up"
              data-aos-delay={index * 150} // har card delay se upar ayega
            >
              {/* Image Container */}
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-200 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-300 leading-relaxed text-xs">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;

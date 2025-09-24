import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const TestimonialData = [
  {
    id: 1,
    name: "Victor",
    text: "Abdullah’s Guest Posting services helped us build strong backlinks on authority websites. Our site traffic and brand trust improved a lot.",
    img: "./man1.jpg",
    aos: "fade-up",
  },
  {
    id: 2,
    name: "Lorem",
    text: "His SEO strategies were on point — our keywords started ranking higher and organic traffic increased significantly within months.",
    img: "./man4.jpg",
    aos: "fade-up",
  },
  {
    id: 3,
    name: "David",
    text: "We hired Abdullah for Web Development and he delivered a clean, responsive website. Smooth UI and fast performance impressed us.",
    img: "./Man3.png",
    aos: "fade-up",
  },
  {
    id: 4,
    name: "Olivia",
    text: "Managing finances became super easy after Abdullah set up QuickBooks Online for us. Reports are now accurate and book-keeping is good.",
    img: "./girl1.jpg",
    aos: "fade-up",
  },
  {
    id: 5,
    name: "Daniel",
    text: "I needed a professional resume and academic assignment. Abdullah’s writing was high-quality, well-structured, and helped me stand out.",
    img: "./girl2.jpg",
    aos: "fade-up",
  },
  {
    id: 6,
    name: "Sophia",
    text: "His logo design service gave my brand a fresh and unique identity. Creative, modern, and exactly what I was looking for.",
    img: "./girl4.webp",
    aos: "fade-up",
  },
  {
    id: 7,
    name: "Michael",
    text: "Abdullah developed my Shopify store. The design is user-friendly, products are well organized, and sales have started growing.",
    img: "./man5.jpg",
    aos: "fade-up",
  },
  {
    id: 8,
    name: "Emma",
    text: "I was struggling with job applications, but his Online Application Service made the process smooth and error-free. Highly recommended!",
    img: "./girl5.jpg",
    aos: "fade-up",
  },
];

const Testimonials = () => {
const settings = {
  dots: false,
  arrows: false,
  infinite: true,
  speed: 800,
  slidesToShow : 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  cssEase: "ease-in-out",
  pauseOnHover: false,
  pauseOnFocus: true,
  responsive: [
    { breakpoint: 10000, settings: { slidesToShow: 3, slidesToScroll: 1 } }, // Desktop
    { breakpoint: 1024, settings: { slidesToShow: 1, slidesToScroll: 1 } },  // Tablet
    { breakpoint: 640, settings: { slidesToShow: 1, slidesToScroll: 1 } },   // Mobile
  ],
};
  return (
    <div className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-12 mx-auto max-w-[600px]">
          <p className="text-sm font-semibold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            What Clients Say
          </p>
          <h1 className="text-4xl font-bold text-gray-200 sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-b from-blue-300 to-purple-600">
            Testimonials
          </h1>
          <p className="text-sm text-gray-400 mt-2">
            Words from my clients & collaborators.
          </p>
        </div>

        {/* Slider */}
        <Slider {...settings}>
          {TestimonialData.map((data) => (
            <div key={data.id} className="px-3">
              <div
                className="flex flex-col items-center gap-4 p-8 rounded-2xl 
  bg-gradient-to-b from-black to-purple-800/40 backdrop-blur-lg shadow-lg 
  hover:shadow-purple-500/40 transition duration-500 relative"
              >
                <img
                  src={data.img}
                  alt={data.name}
                  className="rounded-full w-20 h-20 border-4 border-blue-500/50 shadow-[0_0_25px_rgba(59,130,246,0.6)]"
                />

                <p className="text-gray-300 text-sm leading-relaxed text-center">
                  {data.text}
                </p>

                <h1 className="text-lg font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  {data.name}
                </h1>

                {/* Decorative Quote */}
                <span className="absolute top-2 right-4 text-6xl text-white/20 font-serif">
                  ❝
                </span>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Testimonials;

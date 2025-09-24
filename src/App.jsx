import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import AboutMe from './components/AboutMe';
import Testimonial from './components/Testimonials';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Dealings from './components/Dealings';
import Footer from './components/Footer';

// AOS imports
import AOS from "aos";
import "aos/dist/aos.css";

const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,   // har animation ka duration
      offset: 100,      // scroll hone ke baad kitna niche se start ho
      easing: "ease-in-out", 
      once: true,       // ek bar animation hoga dobara scroll pe repeat nahi
    });
  }, []);

  return (
    <div className="relative min-h-screen">
      {/* Background for entire app */}
      <div className="fixed inset-0 -z-10 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"></div>

      {/* Content */}
      <div className="relative z-10 text-white flex flex-col">
        <Navbar />
        <Hero />
        <AboutMe/>
        <Services />
        <Portfolio/>
        <Dealings/>
        <Testimonial/>
        <Footer/>
      </div>
    </div>
  );
};

export default App;

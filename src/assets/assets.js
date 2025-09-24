// assets.js

// Import all images
import applicationImg from './application.webp';
import ecommerceImg from './ecommerse.webp';
import guestpostingImg from './guestposting.jpg';
import logoDesignImg from './Logodesign.jpeg';
import quickbookImg from './Quickbook.png';
import resumeImg from './resume.jpg';
import seoImg from './seo.jpg';
import tradingImg from './trading.webp';
import webImg from './web.jpg';


// Projects array with separate objects
const projects = [
  {
    id: 1,
    name: "application",
    title: "Application Development",
    description: "Professional application development services for various platforms",
    image: applicationImg
  },
  {
    id: 2,
    name: "ecommerce",
    title: "E-commerce Solutions",
    description: "Complete e-commerce website development and optimization",
    image: ecommerceImg
  },
  {
    id: 3,
    name: "guestposting",
    title: "Guest Posting Services",
    description: "High-quality guest posting for SEO and brand awareness",
    image: guestpostingImg
  },
  {
    id: 4,
    name: "logoDesign",
    title: "Logo Design",
    description: "Creative and professional logo design services",
    image: logoDesignImg
  },
  {
    id: 5,
    name: "quickbook",
    title: "QuickBook Services",
    description: "Accounting and bookkeeping solutions using QuickBook",
    image: quickbookImg
  },
  {
    id: 6,
    name: "resume",
    title: "Resume Writing",
    description: "Professional resume writing and career services",
    image: resumeImg
  },
  {
    id: 7,
    name: "seo",
    title: "SEO Services",
    description: "Search engine optimization and digital marketing",
    image: seoImg
  },
  {
    id: 8,
    name: "trading",
    title: "Trading Solutions",
    description: "Financial trading platforms and analysis tools",
    image: tradingImg
  },
  {
    id: 9,
    name: "web",
    title: "Web Development",
    description: "Custom website development and design services",
    image: webImg
  }
];

// Export the projects array
export default projects;
import React, { useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi"; // npm install react-icons

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = ["Home", "About", "Services", "Portfolio"];

  return (
    <nav className="w-full flex items-center justify-between px-6 sm:px-10 py-5 relative z-10">
      {/* Logo */}
      <div className="flex-shrink-0">
        <img src="./logo1.png" alt="Logo" className="sm:w-24 w-20" />
      </div>

      {/* Center navigation (desktop) */}
      <ul className="hidden sm:flex space-x-10">
        {navItems.map((item) => (
          <li
            key={item}
            className="relative group cursor-pointer text-gray-100 text-sm"
          >
            <a href={`#${item}`} className="block px-1 py-1">
              {item}
              <span className="absolute left-1/2 bottom-[-4px] w-0 h-[1px] bg-white transition-all duration-300 group-hover:left-0 group-hover:w-full"></span>
            </a>
          </li>
        ))}
      </ul>

      {/* Contact button (desktop) */}
      <div className="hidden sm:block">
        <a href="#Footer" >
          <button
            className="bg-gradient-to-r from-purple-500 to-blue-500 text-slate-200 px-6 py-2 rounded-lg shadow-lg shadow-purple-800/40 
             transition-all duration-500 ease-in-out transform hover:scale-105 hover:shadow-blue-800/50 
             hover:from-blue-500 hover:to-purple-500"
          >
            Contact
          </button>
        </a>
      </div>

      {/* Mobile menu button */}
      <div className="sm:hidden z-20">
        <button onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? (
            <HiOutlineX className="text-white w-8 h-8" />
          ) : (
            <HiOutlineMenu className="text-white w-8 h-8" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-screen w-60 bg-black/50 backdrop-blur-md transition-transform duration-300 z-10 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        } lg:hidden`}
      >
        <ul className="flex flex-col items-center gap-5 mt-20 text-sm text-white">
          {navItems.map((item) => (
            <li key={item} className="w-full text-center">
              <a
                href={`#${item}`}
                className="block py-2 cursor-pointer hover:text-gray-300"
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
              {/* Full width line */}
              <hr className="w-full border-t border-white m-0" />
            </li>
          ))}
          <li className="w-full text-center">
            <a
              href="https://wa.me/message/VC3B4UX3ADZEM1"
              className="block w-full"
            >
              <a href="#Footer">
                <button
                  className="bg-gradient-to-r from-purple-500 to-blue-500 text-slate-200 px-6 py-2 rounded hover:bg-gradient-to-l transition"
                  onClick={() => setMenuOpen(false)}
                >
                  Contact
                </button>
              </a>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

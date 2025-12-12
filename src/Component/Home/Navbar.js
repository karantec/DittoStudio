import React, { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Work", path: "/work" },
    { name: "Testimonials", path: "/testimonial" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div
      className={`sticky top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "shadow-xl" : ""
      }`}
    >
      {/* Main Navbar - Premium Style */}
      <nav
        className={`bg-gradient-to-r from-indigo-900 via-purple-900 to-blue-900 text-white transition-all duration-300 ${
          scrolled ? "py-1" : "py-2"
        }`}
      >
        <div className="container mx-auto flex justify-between items-center px-6">
          {/* Logo and Company Name - Made clickable with Link component */}
          <Link to="/" className="flex items-center space-x-2 group">
            <img
              src="/logo2.png"
              alt="Ditto Code Studio Logo"
              className={`transition-all duration-300 ${
                scrolled ? "h-14 w-24" : "h-16 w-28"
              } group-hover:opacity-90`}
            />
            <div className="flex flex-col">
              <span className="font-bold text-2xl bg-clip-text text-transparent bg-gradient-to-r from-purple-300 to-blue-300 group-hover:from-purple-200 group-hover:to-blue-200 transition-all duration-200">
                Ditto Code Studio
              </span>
              <span className="font-light text-sm text-purple-300 group-hover:text-purple-200 transition-colors duration-200">
                Where Code Meets Creativity
              </span>
            </div>
          </Link>

          {/* Desktop Navigation - Only visible on large screens (lg and up) */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map(({ name, path }) => (
              <Link
                key={name}
                to={path}
                className={`relative font-medium px-1 py-2 hover:text-purple-300 transition-colors duration-200
                  ${
                    location.pathname === path
                      ? "text-purple-300"
                      : "text-gray-100"
                  }
                  after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-purple-400 
                  after:transition-all after:duration-300 hover:after:w-full`}
              >
                {name}
              </Link>
            ))}
          </div>

          {/* Hamburger Menu Toggle - Visible on all screens except large (lg) screens */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="focus:outline-none bg-purple-800 bg-opacity-20 p-2 rounded-full transition-colors duration-200 hover:bg-opacity-30"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Menu - Premium Style with Animation */}
        <div
          className={`lg:hidden bg-gradient-to-b from-indigo-900 via-purple-900 to-blue-900 overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-6 py-4 space-y-3">
            {navItems.map(({ name, path }) => (
              <Link
                key={name}
                to={path}
                className={`block py-2 border-b border-gray-800 text-white hover:text-purple-300 transition-colors duration-200 ${
                  location.pathname === path ? "text-purple-300" : ""
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {name}
              </Link>
            ))}

            {/* Top menu items also included in hamburger for tablet and mobile */}
            <div className="pt-6 mt-6 border-t border-gray-800">
              <p className="text-gray-400 text-sm mb-3">Quick Links</p>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;

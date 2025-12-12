import { useState, useEffect } from "react";
import {
  Code2,
  Sparkles,
  ArrowRight,
  ChevronDown,
  Github,
  Linkedin,
  Twitter,
  Menu,
  X,
} from "lucide-react";

export default function DittoCodeHero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showSocialMenu, setShowSocialMenu] = useState(false);
  const [currentWord, setCurrentWord] = useState(0);

  const words = ["Innovation", "Excellence", "Solutions", "Technology"];

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const toggleSocialMenu = () => {
    setShowSocialMenu(!showSocialMenu);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-500 rounded-full filter blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>

      {/* Main content container */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-20">
          <div className="max-w-4xl text-white">
            {/* Logo/Brand with animation */}
            <div
              className={`transition-all duration-700 ease-out mb-6 ${
                isLoaded
                  ? "opacity-100 transform translate-y-0"
                  : "opacity-0 transform translate-y-8"
              }`}
            >
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <Code2 size={28} className="text-white" />
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                    Ditto Code Studio
                  </h1>
                  <p className="text-sm text-purple-300">
                    Where Code Meets Creativity
                  </p>
                </div>
              </div>
            </div>

            {/* Main headline with animation */}
            <div
              className={`transition-all duration-700 delay-300 ease-out ${
                isLoaded
                  ? "opacity-100 transform translate-y-0"
                  : "opacity-0 transform translate-y-8"
              }`}
            >
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Crafting Digital
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
                  Experiences
                </span>
              </h2>
            </div>

            {/* Animated word rotation */}
            <div
              className={`transition-all duration-700 delay-500 ease-out ${
                isLoaded
                  ? "opacity-100 transform translate-y-0"
                  : "opacity-0 transform translate-y-8"
              }`}
            >
              <div className="flex items-center space-x-3 mb-8">
                <Sparkles className="text-yellow-400" size={24} />
                <p className="text-2xl sm:text-3xl md:text-4xl font-semibold">
                  Driven by{" "}
                  <span className="inline-block min-w-[200px] text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-500">
                    {words[currentWord]}
                  </span>
                </p>
              </div>
            </div>

            {/* Description with animation */}
            <div
              className={`transition-all duration-700 delay-700 ease-out ${
                isLoaded
                  ? "opacity-100 transform translate-y-0"
                  : "opacity-0 transform translate-y-8"
              }`}
            >
              <p className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-3xl leading-relaxed mb-8">
                We transform ideas into powerful digital solutions. From web
                applications to mobile experiences, we build technology that
                drives your business forward.
              </p>
            </div>

            {/* Divider */}
            <div
              className={`transition-all duration-700 delay-900 ease-out ${
                isLoaded
                  ? "opacity-100 transform translate-y-0"
                  : "opacity-0 transform translate-y-8"
              }`}
            >
              <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mb-8"></div>
            </div>

            {/* CTA Buttons with animation */}
            <div
              className={`transition-all duration-700 delay-1100 ease-out flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 ${
                isLoaded
                  ? "opacity-100 transform translate-y-0"
                  : "opacity-0 transform translate-y-8"
              }`}
            >
              <button className="group bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-sm sm:text-base uppercase tracking-wide hover:shadow-2xl transition-all duration-300 flex items-center justify-center space-x-2 w-full sm:w-auto">
                <span>Start Your Project</span>
                <ArrowRight
                  className="group-hover:translate-x-1 transition-transform"
                  size={20}
                />
              </button>

              <button className="border-2 border-purple-400 hover:border-purple-300 hover:bg-purple-400 hover:bg-opacity-10 text-white px-8 py-4 rounded-lg font-semibold text-sm sm:text-base uppercase tracking-wide transition-all duration-300 w-full sm:w-auto">
                View Our Work
              </button>
            </div>

            {/* Stats section */}
            <div
              className={`transition-all duration-700 delay-1300 ease-out mt-12 grid grid-cols-3 gap-6 max-w-2xl ${
                isLoaded
                  ? "opacity-100 transform translate-y-0"
                  : "opacity-0 transform translate-y-8"
              }`}
            >
              <div className="text-center sm:text-left">
                <div className="text-3xl sm:text-4xl font-bold text-purple-400">
                  50+
                </div>
                <div className="text-sm text-gray-400 mt-1">Projects Done</div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-3xl sm:text-4xl font-bold text-blue-400">
                  100%
                </div>
                <div className="text-sm text-gray-400 mt-1">
                  Client Satisfaction
                </div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-3xl sm:text-4xl font-bold text-pink-400">
                  24/7
                </div>
                <div className="text-sm text-gray-400 mt-1">Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative code snippets - hidden on mobile */}
      <div className="hidden lg:block absolute top-20 right-20 bg-black bg-opacity-40 backdrop-blur-sm p-4 rounded-lg border border-purple-500 border-opacity-30">
        <code className="text-green-400 text-xs">
          <div>const magic = () => {"{"}</div>
          <div className="ml-4">return &lt;Innovation /&gt;;</div>
          <div>{"}"}</div>
        </code>
      </div>

      <div className="hidden lg:block absolute bottom-32 right-32 w-20 h-20 border-4 border-purple-500 opacity-30 rotate-45"></div>
      <div className="hidden lg:block absolute top-1/3 right-40 w-16 h-16 rounded-full border-4 border-blue-400 opacity-20"></div>

      {/* Social media links - desktop */}
      <div className="hidden md:flex flex-col absolute right-8 top-1/2 transform -translate-y-1/2 z-20 space-y-4">
        <a
          href="#"
          className="w-12 h-12 bg-white bg-opacity-10 hover:bg-purple-600 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 backdrop-blur-sm"
        >
          <Github size={20} color="white" />
        </a>
        <a
          href="#"
          className="w-12 h-12 bg-white bg-opacity-10 hover:bg-blue-600 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 backdrop-blur-sm"
        >
          <Linkedin size={20} color="white" />
        </a>
        <a
          href="#"
          className="w-12 h-12 bg-white bg-opacity-10 hover:bg-blue-400 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 backdrop-blur-sm"
        >
          <Twitter size={20} color="white" />
        </a>
      </div>

      {/* Mobile social menu toggle */}
      <div className="md:hidden absolute top-6 right-6 z-20">
        <button
          onClick={toggleSocialMenu}
          className="w-10 h-10 bg-black bg-opacity-40 backdrop-blur-sm rounded-full flex items-center justify-center border border-purple-500 border-opacity-30"
          aria-label="Toggle social menu"
        >
          {showSocialMenu ? (
            <X size={20} color="white" />
          ) : (
            <Menu size={20} color="white" />
          )}
        </button>

        {showSocialMenu && (
          <div className="absolute top-14 right-0 bg-black bg-opacity-80 backdrop-blur-md p-3 rounded-lg flex space-x-3 border border-purple-500 border-opacity-30">
            <a
              href="#"
              className="w-10 h-10 bg-white bg-opacity-10 hover:bg-purple-600 rounded-full flex items-center justify-center transition duration-300"
            >
              <Github size={18} color="white" />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-white bg-opacity-10 hover:bg-blue-600 rounded-full flex items-center justify-center transition duration-300"
            >
              <Linkedin size={18} color="white" />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-white bg-opacity-10 hover:bg-blue-400 rounded-full flex items-center justify-center transition duration-300"
            >
              <Twitter size={18} color="white" />
            </a>
          </div>
        )}
      </div>

      {/* Scroll down indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 text-white text-center animate-bounce">
        <p className="text-sm mb-2 opacity-70">Explore More</p>
        <ChevronDown size={24} className="mx-auto" />
      </div>

      {/* Global styles */}
      <style jsx global>{`
        .bg-grid-pattern {
          background-image: linear-gradient(
              rgba(255, 255, 255, 0.05) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(255, 255, 255, 0.05) 1px,
              transparent 1px
            );
          background-size: 50px 50px;
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

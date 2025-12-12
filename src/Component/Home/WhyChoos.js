import React from "react";
import { Code2, Rocket, Shield, HeartHandshake } from "lucide-react";

const WhyChooseDitto = () => {
  const reasons = [
    {
      title: "Cutting-Edge Development",
      description:
        "Master craftsmanship in modern web technologies, mobile apps, and scalable cloud solutions that power tomorrow's innovations.",
      icon: (
        <Code2 className="w-12 h-12 text-purple-600 mb-2" strokeWidth={1.5} />
      ),
    },
    {
      title: "Lightning-Fast Delivery",
      description:
        "Agile methodologies and rapid prototyping ensure your product reaches market faster without compromising quality.",
      icon: (
        <Rocket className="w-12 h-12 text-purple-600 mb-2" strokeWidth={1.5} />
      ),
    },
    {
      title: "Rock-Solid Reliability",
      description:
        "Enterprise-grade security, rigorous testing, and 99.9% uptime guarantee. Your success is our commitment.",
      icon: (
        <Shield className="w-12 h-12 text-purple-600 mb-2" strokeWidth={1.5} />
      ),
    },
    {
      title: "True Partnership",
      description:
        "We're not just developers—we're your growth partners. Dedicated support, transparent communication, and shared success.",
      icon: (
        <HeartHandshake
          className="w-12 h-12 text-purple-600 mb-2"
          strokeWidth={1.5}
        />
      ),
    },
  ];

  const stats = [
    { value: "500+", label: "Projects Delivered" },
    { value: "98%", label: "Client Satisfaction" },
    { value: "50+", label: "Expert Developers" },
    { value: "24/7", label: "Support Available" },
  ];

  return (
    <div className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-20 px-4 rounded-2xl shadow-2xl overflow-hidden relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 right-10 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-40 right-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-purple-400 text-sm font-semibold tracking-widest uppercase bg-purple-500/20 px-4 py-2 rounded-full border border-purple-500/30">
              Excellence in Every Line of Code
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
              Ditto Code Studio
            </span>
            ?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We transform bold ideas into exceptional digital experiences that
            drive real business growth
          </p>
          <div className="w-32 h-1.5 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-lg p-8 rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all duration-500 flex flex-col items-center text-center group hover:bg-white/10 hover:-translate-y-3 transform relative overflow-hidden"
              style={{
                animationDelay: `${index * 150}ms`,
                animation: "fadeInUp 0.8s ease-out forwards",
              }}
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-pink-500/0 to-purple-500/0 group-hover:from-purple-500/10 group-hover:via-pink-500/10 group-hover:to-purple-500/10 transition-all duration-500 rounded-2xl"></div>

              <div className="mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 ease-out relative z-10">
                <div className="absolute inset-0 bg-purple-500 rounded-full blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 transform scale-150"></div>
                <div className="relative z-10 p-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl group-hover:from-purple-500/30 group-hover:to-pink-500/30 transition-all duration-500 border border-purple-500/30">
                  {reason.icon}
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors duration-300 relative z-10">
                {reason.title}
              </h3>
              <p className="text-gray-300 leading-relaxed group-hover:text-white transition-colors duration-300 relative z-10">
                {reason.description}
              </p>

              {/* Animated corner accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-500/0 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-bl-full"></div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-purple-500/10 backdrop-blur-lg rounded-2xl border border-purple-500/30 p-8 md:p-12">
          <h3 className="text-3xl font-bold text-white text-center mb-10">
            Proven Track Record of Excellence
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center group cursor-default"
                style={{
                  animation: "scaleIn 0.6s ease-out forwards",
                  animationDelay: `${index * 100 + 800}ms`,
                  opacity: 0,
                }}
              >
                <div className="text-5xl md:text-6xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-gray-300 font-semibold text-sm md:text-base tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <button className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-300 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full hover:from-purple-500 hover:to-pink-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50">
            <span className="relative z-10">Start Your Project Today</span>
            <svg
              className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
            <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          </button>
          <p className="text-gray-400 mt-4 text-sm">
            Join hundreds of satisfied clients who trusted us with their vision
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes gradient {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </div>
  );
};

export default WhyChooseDitto;

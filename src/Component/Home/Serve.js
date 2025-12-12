import { useEffect, useState } from "react";
import {
  ArrowRight,
  Code2,
  Smartphone,
  Palette,
  Shield,
  Cloud,
  Database,
  MessageCircle,
  Sparkles,
  Star,
  ExternalLink,
  Zap,
} from "lucide-react";

const DittoCodeServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Static fallback data
  const staticServices = [
    {
      _id: "1",
      title: "Web Development",
      description:
        "Build powerful, responsive websites with cutting-edge technologies. We create custom web solutions that are fast, secure, and scalable to grow with your business.",
      image:
        "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&h=400&fit=crop",
    },
    {
      _id: "2",
      title: "Mobile App Development",
      description:
        "Create stunning iOS and Android applications that engage users. From concept to deployment, we build mobile experiences that drive results.",
      image:
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
    },
    {
      _id: "3",
      title: "UI/UX Design",
      description:
        "Design beautiful, intuitive interfaces that users love. Our design philosophy combines aesthetics with functionality for optimal user experience.",
      image:
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
    },
    {
      _id: "4",
      title: "Cloud Solutions",
      description:
        "Leverage the power of cloud computing for your business. We provide scalable cloud infrastructure, migration services, and ongoing optimization.",
      image:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
    },
    {
      _id: "5",
      title: "Cybersecurity",
      description:
        "Protect your digital assets with enterprise-grade security. We implement comprehensive security solutions to safeguard your applications and data.",
      image:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop",
    },
    {
      _id: "6",
      title: "Database Management",
      description:
        "Optimize your data infrastructure for performance and reliability. Expert database design, migration, and management services for any scale.",
      image:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
    },
  ];

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://backend.tesodtechnology.com/services/"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch services");
        }

        const data = await response.json();
        setServices(data.slice(0, 6)); // Show only first 6 services
        setLoading(false);
      } catch (error) {
        console.error("Error fetching services, using static data:", error);
        // Use static data as fallback
        setServices(staticServices);
        setError(null); // Don't show error, just use static data
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const getIconForService = (title) => {
    const titleLower = title?.toLowerCase() || "";

    if (titleLower.includes("web") || titleLower.includes("development")) {
      return <Code2 className="w-6 h-6 text-white" />;
    } else if (titleLower.includes("mobile") || titleLower.includes("app")) {
      return <Smartphone className="w-6 h-6 text-white" />;
    } else if (titleLower.includes("design") || titleLower.includes("ui")) {
      return <Palette className="w-6 h-6 text-white" />;
    } else if (
      titleLower.includes("security") ||
      titleLower.includes("protect") ||
      titleLower.includes("cyber")
    ) {
      return <Shield className="w-6 h-6 text-white" />;
    } else if (titleLower.includes("cloud") || titleLower.includes("hosting")) {
      return <Cloud className="w-6 h-6 text-white" />;
    } else if (titleLower.includes("data") || titleLower.includes("database")) {
      return <Database className="w-6 h-6 text-white" />;
    } else {
      return <Zap className="w-6 h-6 text-white" />;
    }
  };

  const handleWhatsAppEnquiry = (serviceTitle) => {
    const message = `Hello Ditto Code Studio! I'm interested in learning more about ${serviceTitle}. Can we discuss this?`;
    const whatsappNumber = "1234567890"; // Replace with Ditto Code Studio's WhatsApp number
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  const getCardGradient = (index) => {
    const gradients = [
      "from-purple-600 via-blue-600 to-indigo-700",
      "from-blue-600 via-indigo-600 to-purple-700",
      "from-indigo-600 via-purple-600 to-pink-600",
      "from-purple-700 via-pink-600 to-blue-600",
      "from-blue-700 via-purple-700 to-indigo-800",
      "from-indigo-700 via-blue-700 to-purple-800",
    ];
    return gradients[index % gradients.length];
  };

  return (
    <section className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-24 relative overflow-hidden min-h-screen">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-500 rounded-full filter blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23A855F7' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-purple-500/30 rounded-full px-6 py-2 mb-6 shadow-lg">
            <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
            <span className="text-purple-300 text-sm font-semibold">
              Our Expertise
            </span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 mb-6">
            Innovative Solutions
          </h2>

          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-8 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
            <Star className="w-5 h-5 text-purple-400 fill-current" />
            <div className="w-8 h-1 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"></div>
          </div>

          <p className="text-gray-300 max-w-4xl mx-auto text-xl leading-relaxed">
            At Ditto Code Studio, we transform ideas into powerful digital
            experiences. Explore our services designed to elevate your business.
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="relative">
              <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
              <div className="absolute inset-0 animate-pulse rounded-full h-16 w-16 border-l-2 border-r-2 border-pink-500"></div>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-900/30 border border-red-500/50 backdrop-blur-sm p-6 mb-8 rounded-xl shadow-lg">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg
                  className="h-6 w-6 text-red-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-red-300 font-medium">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Services Grid */}
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={service._id}
                className="group relative"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Glow Effect */}
                <div
                  className={`absolute -inset-0.5 bg-gradient-to-r ${getCardGradient(
                    index
                  )} rounded-2xl blur opacity-30 group-hover:opacity-60 transition-all duration-500`}
                ></div>

                {/* Main Card */}
                <div className="relative bg-slate-800/80 backdrop-blur-md border border-purple-500/20 rounded-2xl overflow-hidden transform transition-all duration-500 hover:-translate-y-3 hover:scale-105 flex flex-col h-full shadow-xl hover:shadow-2xl hover:shadow-purple-500/30">
                  {/* Premium Badge */}
                  <div className="absolute top-4 right-4 z-20">
                    <div
                      className={`bg-gradient-to-r ${getCardGradient(
                        index
                      )} rounded-full p-2 shadow-lg`}
                    >
                      <Star className="w-4 h-4 text-white fill-current" />
                    </div>
                  </div>

                  {/* Service Image with Enhanced Overlay */}
                  <div className="relative w-full pt-[60%] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className={`absolute top-0 left-0 w-full h-full object-cover transition-all duration-700 ${
                        hoveredIndex === index
                          ? "scale-110 brightness-110"
                          : "scale-100"
                      }`}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src =
                          "https://via.placeholder.com/600x400/8B5CF6/ffffff?text=Ditto+Code+Studio";
                      }}
                    />

                    {/* Dynamic Gradient Overlay */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-t ${getCardGradient(
                        index
                      )} opacity-60 mix-blend-multiply`}
                    ></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-purple-900/30 to-transparent"></div>

                    {/* Floating Icon */}
                    <div className="absolute bottom-4 left-4">
                      <div
                        className={`bg-gradient-to-r ${getCardGradient(
                          index
                        )} rounded-lg p-3 shadow-xl backdrop-blur-sm transform transition-transform duration-300 ${
                          hoveredIndex === index ? "scale-110 rotate-6" : ""
                        }`}
                      >
                        {getIconForService(service.title)}
                      </div>
                    </div>
                  </div>

                  {/* Service Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all duration-300 min-h-[3rem]">
                      {service.title}
                    </h3>

                    <p className="text-gray-300 mb-6 flex-grow leading-relaxed text-sm">
                      {service.description && service.description.length > 120
                        ? service.description.substring(0, 120) + "..."
                        : service.description}
                    </p>

                    {/* Enquiry Button */}
                    <button
                      onClick={() => handleWhatsAppEnquiry(service.title)}
                      className={`w-full bg-gradient-to-r ${getCardGradient(
                        index
                      )} hover:shadow-2xl hover:shadow-purple-500/40 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 group/btn mt-auto`}
                    >
                      <MessageCircle className="w-5 h-5 group-hover/btn:animate-bounce" />
                      <span>Get Started</span>
                      <ArrowRight className="w-5 h-5 transform transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>

                  {/* Animated Border */}
                  <div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${getCardGradient(
                      index
                    )} opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none`}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* View All Services Button */}
        {!loading && !error && (
          <div className="mt-20 text-center">
            <button className="relative inline-flex items-center px-10 py-4 overflow-hidden text-lg font-bold text-white bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-2xl shadow-2xl shadow-purple-500/30 group hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105">
              {/* Button Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300 -z-10"></div>

              <span className="relative flex items-center gap-3 z-10">
                <Sparkles className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
                Explore All Services
                <ExternalLink className="w-5 h-5 transform transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>

              {/* Shine effect */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            </button>
          </div>
        )}
      </div>

      {/* Decorative elements */}
      <div className="hidden lg:block absolute bottom-20 left-20 w-20 h-20 border-4 border-purple-500 opacity-20 rotate-45"></div>
      <div className="hidden lg:block absolute top-40 right-32 w-16 h-16 rounded-full border-4 border-pink-400 opacity-20"></div>
    </section>
  );
};

export default DittoCodeServices;

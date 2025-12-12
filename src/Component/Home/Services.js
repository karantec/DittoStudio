import React from "react";

const SERVICES = [
  {
    _id: "s-web",
    title: "Web Development",
    image:
      "https://via.placeholder.com/800x600/10b981/ffffff?text=Web+Development",
    description:
      "Full-stack web development (React/Next.js, Node.js, Express, MongoDB). Fast, SEO-friendly, and responsive websites tailored to business goals.",
    highlights: [
      "Custom web apps & SPAs",
      "Performance & SEO optimizations",
      "E-commerce & integrations",
    ],
  },
  {
    _id: "s-ux",
    title: "UI / UX Design",
    image:
      "https://via.placeholder.com/800x600/06b6d4/ffffff?text=UI+%2F+UX+Design",
    description:
      "Human-centered product and interface design — wireframes, high-fidelity prototypes, and design systems that scale.",
    highlights: [
      "User research & testing",
      "Prototypes (Figma)",
      "Design systems & components",
    ],
  },
  {
    _id: "s-mobile",
    title: "Mobile App Development",
    image: "https://via.placeholder.com/800x600/7c3aed/ffffff?text=Mobile+Apps",
    description:
      "Cross-platform apps built with React Native / Expo or native where required. Fast iteration, OTA updates and store deployment support.",
    highlights: [
      "React Native / Expo",
      "App store publishing",
      "Push & analytics",
    ],
  },
  {
    _id: "s-ecom",
    title: "E‑commerce Solutions",
    image: "https://via.placeholder.com/800x600/f59e0b/ffffff?text=E-commerce",
    description:
      "Robust e‑commerce platforms (custom or Shopify/WooCommerce), payments, order flows and vendor onboarding.",
    highlights: [
      "Payment & shipping",
      "Multi-vendor setups",
      "Conversion focused UX",
    ],
  },
  {
    _id: "s-digital",
    title: "Digital Marketing & SEO",
    image:
      "https://via.placeholder.com/800x600/ef4444/ffffff?text=SEO+%26+Marketing",
    description:
      "Growth-focused marketing: SEO, content strategy, paid ads, and analytics to increase traffic and conversions.",
    highlights: [
      "Technical SEO",
      "Paid campaigns (PPC)",
      "Content & growth strategy",
    ],
  },
  {
    _id: "s-brand",
    title: "Branding & Visual Identity",
    image: "https://via.placeholder.com/800x600/0ea5a4/ffffff?text=Branding",
    description:
      "Brand strategy, visual identity, logos, and collateral that communicate your positioning and help you stand out.",
    highlights: ["Brand strategy", "Logo & guidelines", "Marketing collateral"],
  },
  {
    _id: "s-saas",
    title: "SaaS Product Development",
    image:
      "https://via.placeholder.com/800x600/3b82f6/ffffff?text=SaaS+Development",
    description:
      "From MVP to scale — subscription billing, multi-tenant architecture, analytics, and secure deployments.",
    highlights: [
      "MVP & prototyping",
      "Billing & subscriptions",
      "Scalable architecture",
    ],
  },
  {
    _id: "s-support",
    title: "Maintenance & Support",
    image: "https://via.placeholder.com/800x600/94a3b8/ffffff?text=Support",
    description:
      "Ongoing maintenance, monitoring, performance tuning, and feature delivery so your product stays healthy.",
    highlights: [
      "SLAs & retainer plans",
      "Bug fixes & updates",
      "Monitoring & backups",
    ],
  },
];

const Services = () => {
  // Static WhatsApp contact (include country code without +). Replace with your number if needed.
  const phoneNumber = "919798316854";

  const handleWhatsAppEnquiry = (serviceTitle) => {
    const message = `Hi! I'm interested in your ${serviceTitle} service. Could you please provide more details and pricing information?`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="services-page bg-gradient-to-b from-gray-50 to-white min-h-screen">
      {/* Hero */}
      <header className="relative py-28 overflow-hidden bg-gradient-to-r from-green-700 via-teal-700 to-cyan-800">
        <div className="absolute top-0 left-0 w-full h-full opacity-20">
          <div className="absolute w-96 h-96 rounded-full bg-white/10 -top-20 -left-20 blur-3xl"></div>
          <div className="absolute w-96 h-96 rounded-full bg-cyan-500/10 bottom-0 right-0 blur-3xl"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight text-white tracking-tight">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-200 to-cyan-200">
                Agency
              </span>{" "}
              Services
            </h1>
            <p className="text-xl text-green-100 font-light">
              End‑to‑end digital product, design and growth services for
              startups and enterprises.
            </p>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 -mt-20 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-24 border border-gray-100">
          <div className="flex items-center mb-8">
            <div className="mr-4">
              <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-white"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path>
                </svg>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800">What we do</h2>
              <p className="text-gray-600 mt-2">
                We partner with product teams to ship reliable, usable, and
                scalable digital experiences.
              </p>
            </div>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => (
              <div
                key={service._id}
                className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col border border-gray-100 hover:-translate-y-1"
              >
                <div className="relative w-full pt-[60%] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://via.placeholder.com/300x200/10b981/ffffff?text=Service";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-teal-600 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3 flex-grow line-clamp-3 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="text-xs text-gray-500 mb-4 space-y-1">
                    {service.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <svg
                          className="w-4 h-4 mt-1 text-green-500"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M20.285 6.709l-11.024 11.024-5.547-5.547 1.414-1.414 4.133 4.133 9.61-9.61z" />
                        </svg>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto">
                    <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-4"></div>
                    <button
                      onClick={() => handleWhatsAppEnquiry(service.title)}
                      className="w-full bg-green-600 text-white px-4 py-2 text-sm font-medium rounded-lg hover:bg-green-700 transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516" />
                      </svg>
                      WhatsApp Enquiry
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-10 text-center">
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">
              Need a Custom Solution?
            </h3>
            <p className="text-gray-500 mb-6">
              We design and build custom projects — tell us your idea and we’ll
              build the plan.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button
                onClick={() => handleWhatsAppEnquiry("Custom Solution")}
                className="px-8 py-3 bg-white text-teal-700 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 text-lg"
              >
                Get Quote
              </button>
              <button
                onClick={() => handleWhatsAppEnquiry("General Inquiry")}
                className="px-8 py-3 bg-transparent border-2 border-teal-700 text-teal-700 rounded-full font-semibold hover:bg-teal-50 transition-all duration-300 text-lg"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;

import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Send,
  ChevronRight,
} from "lucide-react";

const Footer = () => {
  const quickLinks = [
    {
      title: "Company",
      links: ["About Us", "Services", "Case Studies", "Blog"],
    },
    {
      title: "Support",
      links: ["Contact", "FAQ", "Careers", "Support Ticket"],
    },
    {
      title: "Legal",
      links: ["Privacy Policy", "Terms of Service", "Disclaimer", "Sitemap"],
    },
  ];

  const services = [
    "Web Development",
    "Mobile App Development",
    "UI/UX Design",
    "Digital Marketing",
    "Cloud Solutions",
    "Software Consulting",
  ];

  const clients = [
    "Company A",
    "Company B",
    "Company C",
    "Company D",
    "Company E",
    "Company F",
  ];

  const products = [
    "Product 1",
    "Product 2",
    "Product 3",
    "Product 4",
    "Product 5",
    "Product 6",
  ];

  return (
    <footer className="bg-gradient-to-b from-purple-900 via-purple-950 to-black text-white">
      {/* Top Pattern */}
      <div className="h-1 bg-gradient-to-r from-pink-400 via-purple-500 to-purple-600"></div>

      <div className="container mx-auto px-6 py-16">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div className="space-y-6">
            {/* Company Logo */}
            <div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
                Ditto Code Studio
              </h2>
            </div>

            {/* Description */}
            <p className="text-gray-300 text-sm leading-relaxed">
              For inquiries, reach out to our dedicated team for prompt
              assistance. We're here to address any questions or concerns you
              may have. Contact us today for personalized support and expert
              guidance.
            </p>

            {/* Contact Info */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start">
                <MapPin className="mr-3 h-5 w-5 text-pink-400 flex-shrink-0 mt-1" />
                <span className="text-sm text-gray-300">
                  Ranchi
                  <br />
                  Jharkhand, India
                </span>
              </div>
              <div className="flex items-center">
                <Phone className="mr-3 h-5 w-5 text-pink-400 flex-shrink-0" />
                <span className="text-sm text-gray-300 hover:text-white transition-colors">
                  +91 XXXXXXXXXX
                </span>
              </div>
              <div className="flex items-center">
                <Mail className="mr-3 h-5 w-5 text-pink-400 flex-shrink-0" />
                <a
                  href="mailto:info@dittocodestudio.com"
                  className="text-sm text-gray-300 hover:text-white transition-colors"
                >
                  info@dittocodestudio.com
                </a>
              </div>
            </div>

            {/* Social Media */}
            <div className="pt-2">
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="bg-purple-600/20 p-2 rounded-full hover:bg-purple-600/40 transition-all"
                >
                  <Facebook className="h-5 w-5 text-pink-400" />
                </a>
                <a
                  href="#"
                  className="bg-purple-600/20 p-2 rounded-full hover:bg-purple-600/40 transition-all"
                >
                  <Twitter className="h-5 w-5 text-pink-400" />
                </a>
                <a
                  href="#"
                  className="bg-purple-600/20 p-2 rounded-full hover:bg-purple-600/40 transition-all"
                >
                  <Instagram className="h-5 w-5 text-pink-400" />
                </a>
                <a
                  href="#"
                  className="bg-purple-600/20 p-2 rounded-full hover:bg-purple-600/40 transition-all"
                >
                  <Linkedin className="h-5 w-5 text-pink-400" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          {quickLinks.map((section) => (
            <div key={section.title} className="mt-6 md:mt-0">
              <h3 className="font-bold mb-6 text-lg relative">
                <span className="relative z-10">{section.title}</span>
                <span className="absolute bottom-0 left-0 w-12 h-1 bg-gradient-to-r from-pink-500 to-purple-500"></span>
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li
                    key={link}
                    className="transition-transform hover:translate-x-1"
                  >
                    <a
                      href="#"
                      className="text-gray-300 hover:text-pink-400 transition-colors flex items-center"
                    >
                      <ChevronRight className="h-4 w-4 mr-2 text-purple-500" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="mt-16 pt-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            © 2025 Ditto Code Studio. All Rights Reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors text-sm"
            >
              Terms of Service
            </a>
            <span className="text-gray-600">|</span>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors text-sm"
            >
              Privacy Policy
            </a>
            <span className="text-gray-600">|</span>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors text-sm"
            >
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

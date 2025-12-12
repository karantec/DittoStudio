import React, { useState } from "react";
import {
  MapPin,
  Mail,
  MessageCircle,
  Phone,
  Home,
  Send,
  Clock,
  Users,
  Award,
} from "lucide-react";

const ContactPage = () => {
  // Form data state
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState("");

  // Handle form input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setSubmissionStatus("success");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
      setIsSubmitting(false);

      // Clear status after 5 seconds
      setTimeout(() => setSubmissionStatus(""), 5000);
    }, 2000);
  };

  // Company contact details (updated)
  const COMPANY_NAME = "Ditto Code Studio";
  const COMPANY_EMAIL = "karanrana620193@gmail.com";
  const COMPANY_PHONE_DISPLAY = "+91 9798316854";
  const COMPANY_PHONE_TEL = "tel:+919798316854"; // anchor href
  const OFFICE_ADDRESS_LINE1 = "Sector 2, Near Lalpur Chowk";
  const OFFICE_ADDRESS_LINE2 = "Ranchi, Jharkhand, India";
  // Ranchi coordinates (approx)
  const RANCHI_LAT = 23.3441;
  const RANCHI_LNG = 85.3096;
  const MAP_DIRECTIONS_LINK = `https://www.google.com/maps/dir/?api=1&destination=${RANCHI_LAT},${RANCHI_LNG}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Header Section */}
      <section className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-y-3"></div>
          <div className="absolute top-0 left-0 w-full h-full">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full bg-white/5"
                style={{
                  width: Math.random() * 100 + 50 + "px",
                  height: Math.random() * 100 + 50 + "px",
                  left: Math.random() * 100 + "%",
                  top: Math.random() * 100 + "%",
                  animationDelay: Math.random() * 2 + "s",
                }}
              ></div>
            ))}
          </div>
        </div>

        <div className="relative container mx-auto px-6 py-24">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8">
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm font-medium">We're Here to Help</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Get in{" "}
              <span className="bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
                Touch
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-blue-100 mb-6 leading-relaxed max-w-3xl mx-auto">
              Ready to start your next project with {COMPANY_NAME}? We'd love to
              hear from you. Send us a message and we'll respond as soon as
              possible.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                <Clock className="w-5 h-5 text-blue-300" />
                <span className="text-sm">24/7 Support Available</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                <Users className="w-5 h-5 text-blue-300" />
                <span className="text-sm">Expert Team Ready</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                <Award className="w-5 h-5 text-blue-300" />
                <span className="text-sm">Trusted by 1000+ Clients</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 -mt-16 relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Mail className="w-8 h-8" />,
                title: "Email Us",
                description: "Drop us a line anytime",
                contact: COMPANY_EMAIL,
                action: "Send Email",
                href: `mailto:${COMPANY_EMAIL}`,
                gradient: "from-blue-500 to-cyan-500",
              },
              {
                icon: <Phone className="w-8 h-8" />,
                title: "Call Us",
                description: "Speak with our team",
                contact: COMPANY_PHONE_DISPLAY,
                action: "Call Now",
                href: COMPANY_PHONE_TEL,
                gradient: "from-green-500 to-emerald-500",
              },
              {
                icon: <MessageCircle className="w-8 h-8" />,
                title: "Live Chat",
                description: "Get instant support",
                contact: "Available 24/7",
                action: "Start Chat",
                href: "#chat", // you can wire to chat widget
                gradient: "from-purple-500 to-pink-500",
              },
              {
                icon: <Home className="w-8 h-8" />,
                title: "Visit Us",
                description: "Our office location",
                contact: `${OFFICE_ADDRESS_LINE1}, Ranchi`,
                action: "Get Directions",
                href: MAP_DIRECTIONS_LINK,
                gradient: "from-orange-500 to-red-500",
              },
            ].map((item, index) => (
              <div key={index} className="group">
                <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                  <div
                    className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${item.gradient} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{item.description}</p>
                  <p className="text-gray-800 font-semibold mb-4 break-words">
                    {item.href ? (
                      <a
                        href={item.href}
                        className="hover:underline"
                        target={
                          item.href.startsWith("http") ? "_blank" : "_self"
                        }
                        rel="noopener noreferrer"
                      >
                        {item.contact}
                      </a>
                    ) : (
                      item.contact
                    )}
                  </p>
                  <a
                    href={item.href || "#"}
                    className={`inline-flex items-center justify-center w-full py-3 px-4 rounded-xl bg-gradient-to-r ${item.gradient} text-white font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
                    target={
                      item.href && item.href.startsWith("http")
                        ? "_blank"
                        : "_self"
                    }
                    rel="noopener noreferrer"
                  >
                    {item.action}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Find Us Here
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Located in Ranchi, Jharkhand — we're easily accessible and ready
              to welcome you.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
            <div className="h-[500px] relative">
              <iframe
                src={`https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d113966.78628093463!2d${RANCHI_LNG}!3d${RANCHI_LAT}!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDIwJzQwLjAiTiA4NcKwMTgnMzAuMCJF!5e0!3m2!1sen!2sin!4v1600000000000`}
                className="w-full h-full"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${COMPANY_NAME} Location - Ranchi`}
              ></iframe>

              {/* Map Overlay Card */}
              <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border border-gray-200 max-w-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-blue-100 rounded-full">
                    <MapPin className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{COMPANY_NAME}</h3>
                    <p className="text-sm text-gray-600">
                      {OFFICE_ADDRESS_LINE1}
                    </p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {OFFICE_ADDRESS_LINE1}
                  <br />
                  {OFFICE_ADDRESS_LINE2}
                </p>
                <div className="mt-4 flex gap-2">
                  <a
                    href={COMPANY_PHONE_TEL}
                    className="text-sm px-3 py-2 bg-blue-50 rounded-md text-blue-700 font-semibold"
                  >
                    Call
                  </a>
                  <a
                    href={`mailto:${COMPANY_EMAIL}`}
                    className="text-sm px-3 py-2 bg-blue-50 rounded-md text-blue-700 font-semibold"
                  >
                    Email
                  </a>
                  <a
                    href={MAP_DIRECTIONS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm px-3 py-2 bg-blue-50 rounded-md text-blue-700 font-semibold"
                  >
                    Directions
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                Send Us a Message
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Have a project in mind? Fill out the form below and{" "}
                {COMPANY_NAME} will get back to you within 24 hours.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
              <form onSubmit={handleSubmit} className="p-8 md:p-12">
                <div className="space-y-8">
                  {/* Name Fields */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full px-4 py-4 text-gray-700 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-300"
                        placeholder="Enter your first name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full px-4 py-4 text-gray-700 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-300"
                        placeholder="Enter your last name"
                      />
                    </div>
                  </div>

                  {/* Email and Phone */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-4 text-gray-700 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-300"
                        placeholder="your.email@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-4 text-gray-700 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-300"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-4 text-gray-700 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-300"
                      placeholder="What's this about?"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows="6"
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-4 text-gray-700 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-300 resize-none"
                      placeholder="Tell us about your project, questions, or how we can help you..."
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <div className="text-center">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          Sending Message...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Send Message
                        </>
                      )}
                    </button>
                  </div>

                  {/* Success Message */}
                  {submissionStatus === "success" && (
                    <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center">
                      <div className="inline-flex p-3 bg-green-100 rounded-full mb-4">
                        <svg
                          className="w-6 h-6 text-green-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M5 13l4 4L19 7"
                          ></path>
                        </svg>
                      </div>
                      <h3 className="text-lg font-semibold text-green-800 mb-2">
                        Message Sent Successfully!
                      </h3>
                      <p className="text-green-600">
                        Thank you for reaching out to {COMPANY_NAME}. We'll get
                        back to you within 24 hours.
                      </p>
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Why Choose Us?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're committed to providing exceptional service and building
              lasting relationships with our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Clock className="w-12 h-12 text-blue-600" />,
                title: "Quick Response",
                description:
                  "We respond to all inquiries within 2 hours during business hours.",
              },
              {
                icon: <Users className="w-12 h-12 text-blue-600" />,
                title: "Expert Team",
                description:
                  "Our experienced professionals are ready to help with any challenge.",
              },
              {
                icon: <Award className="w-12 h-12 text-blue-600" />,
                title: "Proven Results",
                description: `Trusted by over 1000+ satisfied clients — ${COMPANY_NAME}.`,
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex p-4 bg-blue-50 rounded-2xl mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;

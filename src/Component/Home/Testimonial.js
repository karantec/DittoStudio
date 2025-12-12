import { useState, useEffect, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Quote,
  Star,
  TrendingUp,
  Users,
  Award,
  AlertCircle,
  RefreshCw,
  Code2,
  Sparkles,
} from "lucide-react";

const StarRating = ({ rating = 5 }) => {
  const fullStars = Math.floor(rating);
  return (
    <div className="flex items-center">
      {[...Array(fullStars)].map((_, i) => (
        <Star
          key={`star-${i}`}
          className="w-5 h-5 text-amber-400 fill-amber-400"
        />
      ))}
      {[...Array(5 - fullStars)].map((_, i) => (
        <Star key={`empty-star-${i}`} className="w-5 h-5 text-amber-400" />
      ))}
    </div>
  );
};

const TestimonialSkeleton = () => (
  <div className="px-3">
    <div className="h-full bg-slate-800/80 backdrop-blur-md rounded-2xl shadow-lg p-8 border border-purple-500/20 animate-pulse">
      <div className="space-y-3 mb-6">
        <div className="h-4 bg-slate-700 rounded w-full"></div>
        <div className="h-4 bg-slate-700 rounded w-5/6"></div>
        <div className="h-4 bg-slate-700 rounded w-4/6"></div>
      </div>
      <div className="flex mb-4 space-x-1">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="w-5 h-5 bg-slate-700 rounded"></div>
        ))}
      </div>
      <div className="flex items-center">
        <div className="w-14 h-14 bg-slate-700 rounded-full"></div>
        <div className="ml-4 space-y-2">
          <div className="h-4 bg-slate-700 rounded w-24"></div>
          <div className="h-3 bg-slate-700 rounded w-32"></div>
        </div>
      </div>
    </div>
  </div>
);

const ErrorMessage = ({ message, onRetry }) => (
  <div className="bg-red-900/30 border border-red-500/50 backdrop-blur-sm rounded-2xl p-8 text-center">
    <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
    <h3 className="text-lg font-semibold text-red-300 mb-2">
      Failed to Load Testimonials
    </h3>
    <p className="text-red-400 mb-4">{message}</p>
    <button
      onClick={onRetry}
      className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
    >
      <RefreshCw className="w-4 h-4 mr-2" />
      Try Again
    </button>
  </div>
);

const NAMES = [
  {
    name: "Amit Verma",
    country: "India",
    position: "Founder",
    org: "Staylon Beauty",
  },
  {
    name: "Priya Sharma",
    country: "India",
    position: "Head of Marketing",
    org: "DesiQNA",
  },
  {
    name: "Rakesh Patel",
    country: "India",
    position: "Product Manager",
    org: "CourseDesiQNA",
  },
  {
    name: "Nisha Gupta",
    country: "India",
    position: "Co-founder",
    org: "CodeLegal",
  },
  { name: "Suresh Kumar", country: "India", position: "CTO", org: "Lets-Code" },
  { name: "John Miller", country: "USA", position: "CEO", org: "NextInVision" },
  {
    name: "Sarah Johnson",
    country: "USA",
    position: "Marketing Director",
    org: "TechSolutions",
  },
  {
    name: "Emily Clark",
    country: "USA",
    position: "Product Owner",
    org: "NothingBefore",
  },
  {
    name: "David Brown",
    country: "USA",
    position: "Travel Manager",
    org: "TravelWorld",
  },
  { name: "Alex Turner", country: "USA", position: "CTO", org: "BinkeyIT" },
  {
    name: "Maya Nair",
    country: "India",
    position: "Designer",
    org: "DevMarket",
  },
  {
    name: "Rohit Joshi",
    country: "India",
    position: "SaaS Owner",
    org: "BookingCore",
  },
];

const MESSAGE_TEMPLATES = [
  "Ditto Code Studio transformed our vision into reality with exceptional precision and professionalism.",
  "Working with Ditto Code Studio was seamless. Their technical expertise exceeded all expectations.",
  "The team delivered outstanding results. Communication was clear and delivery was always on time.",
  "Ditto Code Studio's innovative solutions helped us scale our platform efficiently.",
  "Professional, responsive, and technically brilliant. Now our trusted development partner.",
  "They crafted a stunning UI and robust backend. Their expertise saved us significant time.",
  "Outstanding support and rapid turnaround. Our users love the improvements they implemented.",
  "Delivered excellence with clear milestones, great documentation, and fast responses.",
  "Reliable and highly skilled. Helped reduce costs while improving our conversion rate.",
  "Fantastic collaboration. They translated our vision into a polished product.",
  "Their engineering guidance was invaluable to our successful launch.",
  "Highly skilled team with exceptional project management capabilities.",
];

const TESTIMONIALS_STATIC = NAMES.map((person, idx) => ({
  _id: `t-${idx + 1}`,
  name: person.name,
  position: person.position,
  organization: person.org,
  message: `${MESSAGE_TEMPLATES[idx % MESSAGE_TEMPLATES.length]} — ${
    person.org
  }`,
  photo: `https://ui-avatars.com/api/?name=${encodeURIComponent(
    person.name
  )}&background=8B5CF6&color=fff&size=128`,
  country: person.country,
  createdAt: new Date(Date.now() - idx * 86400000).toISOString(),
}));

const DittoCodeTestimonials = () => {
  const [testimonials] = useState(TESTIMONIALS_STATIC);
  const [loading] = useState(false);
  const [error, setError] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [autoplay, setAutoplay] = useState(true);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const autoplayRef = useRef(null);
  const [itemsToShow, setItemsToShow] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setItemsToShow(1);
      else if (window.innerWidth < 1024) setItemsToShow(2);
      else setItemsToShow(3);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!autoplay || loading || error || testimonials.length === 0) return;
    autoplayRef.current = setTimeout(() => goToNext(), 5000);
    return () => {
      if (autoplayRef.current) clearTimeout(autoplayRef.current);
    };
  }, [activeIndex, autoplay, loading, error, testimonials.length, itemsToShow]);

  const pauseAutoplay = () => setAutoplay(false);
  const resumeAutoplay = () => setAutoplay(true);

  const goToPrev = () => {
    if (isAnimating || testimonials.length === 0) return;
    setIsAnimating(true);
    setActiveIndex((prev) =>
      prev === 0 ? Math.max(0, testimonials.length - itemsToShow) : prev - 1
    );
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToNext = () => {
    if (isAnimating || testimonials.length === 0) return;
    setIsAnimating(true);
    setActiveIndex((prev) =>
      prev >= testimonials.length - itemsToShow ? 0 : prev + 1
    );
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToSlide = (index) => {
    if (isAnimating || testimonials.length === 0) return;
    setIsAnimating(true);
    setActiveIndex(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handleTouchStart = (e) => setTouchStart(e.targetTouches[0].clientX);
  const handleTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);
  const handleTouchEnd = () => {
    if (Math.abs(touchStart - touchEnd) < 50) return;
    if (touchStart - touchEnd > 50) goToNext();
    if (touchStart - touchEnd < -50) goToPrev();
  };

  const retryFetch = () => setError(null);

  return (
    <div className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 min-h-screen">
      {/* Hero Section */}
      <header className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-500 rounded-full filter blur-3xl animate-pulse"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center mr-4">
                <Code2 size={32} className="text-white" />
              </div>
              <h1 className="text-4xl font-bold text-white">
                Ditto Code Studio
              </h1>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight text-white">
              What Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
                Clients Say
              </span>
            </h2>
            <p className="text-xl text-purple-200 mb-4">
              Trusted by businesses worldwide
            </p>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Hear from the businesses and individuals who have transformed
              their success with Ditto Code Studio's innovative solutions.
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-6 relative">
        {/* Stats Section */}
        <div className="bg-slate-800/60 backdrop-blur-md border border-purple-500/20 rounded-2xl shadow-xl p-10 mb-24 transform -mt-24 relative z-20">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center shadow-lg mr-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Our Impact in Numbers
              </h2>
            </div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Real results that speak louder than words. Measurable impact
              delivered for our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-gradient-to-br from-purple-900/50 to-indigo-900/50 backdrop-blur-sm rounded-2xl shadow-lg p-8 text-center group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-purple-500/30">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Award className="w-8 h-8 text-white" />
              </div>
              <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-4">
                98%
              </div>
              <div className="text-white text-xl font-semibold mb-2">
                Client Satisfaction Rate
              </div>
              <p className="text-gray-400 text-sm">
                Based on post-project surveys
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-900/50 to-purple-900/50 backdrop-blur-sm rounded-2xl shadow-lg p-8 text-center group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-blue-500/30">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 mb-4">
                {testimonials.length}+
              </div>
              <div className="text-white text-xl font-semibold mb-2">
                Happy Clients
              </div>
              <p className="text-gray-400 text-sm">Across various industries</p>
            </div>

            <div className="bg-gradient-to-br from-indigo-900/50 to-pink-900/50 backdrop-blur-sm rounded-2xl shadow-lg p-8 text-center group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-indigo-500/30">
              <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-400 mb-4">
                45%
              </div>
              <div className="text-white text-xl font-semibold mb-2">
                Average Growth
              </div>
              <p className="text-gray-400 text-sm">
                Within 6 months of completion
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-purple-500/20">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400 mb-2">5+</div>
              <div className="text-gray-400 text-sm">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">24/7</div>
              <div className="text-gray-400 text-sm">Support Available</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-400 mb-2">15+</div>
              <div className="text-gray-400 text-sm">Industries Served</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-400 mb-2">
                100%
              </div>
              <div className="text-gray-400 text-sm">Project Completion</div>
            </div>
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="bg-slate-800/60 backdrop-blur-md border border-purple-500/20 rounded-2xl shadow-xl p-10 mb-24">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center shadow-lg mr-4">
                <Quote className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Client Success Stories
              </h2>
            </div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Our clients' success is our success. Here's what they say about
              working with Ditto Code Studio.
            </p>
          </div>

          {error && <ErrorMessage message={error} onRetry={retryFetch} />}

          {loading && !error && (
            <div className="relative overflow-hidden py-8">
              <div className="flex">
                {[...Array(itemsToShow)].map((_, index) => (
                  <TestimonialSkeleton key={index} />
                ))}
              </div>
            </div>
          )}

          {!loading && !error && testimonials.length > 0 && (
            <div
              className="relative overflow-hidden py-8"
              onMouseEnter={pauseAutoplay}
              onMouseLeave={resumeAutoplay}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${
                    activeIndex * (100 / itemsToShow)
                  }%)`,
                  width: `${(testimonials.length / itemsToShow) * 100}%`,
                }}
              >
                {testimonials.map((testimonial) => (
                  <div
                    key={testimonial._id}
                    className="px-3"
                    style={{
                      width: `${(100 / testimonials.length) * itemsToShow}%`,
                    }}
                  >
                    <div className="h-full bg-slate-800/80 backdrop-blur-md rounded-2xl shadow-lg p-8 flex flex-col relative overflow-hidden border border-purple-500/20 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 hover:-translate-y-1">
                      <div className="absolute -top-2 -right-2 opacity-10">
                        <Quote className="w-16 h-16 text-purple-400" />
                      </div>

                      <p className="text-gray-300 italic mb-6 flex-grow text-lg leading-relaxed">
                        "{testimonial.message}"
                      </p>

                      <div className="mb-4">
                        <StarRating rating={5} />
                      </div>

                      <div className="flex items-center mt-auto">
                        <div className="bg-gradient-to-br from-purple-500 to-blue-500 p-1 rounded-full shadow-sm">
                          <img
                            src={testimonial.photo}
                            alt={testimonial.name}
                            className="w-14 h-14 rounded-full object-cover"
                            onError={(e) => {
                              e.target.src = "/api/placeholder/80/80";
                            }}
                          />
                        </div>
                        <div className="ml-4">
                          <h3 className="font-bold text-white text-lg">
                            {testimonial.name}
                          </h3>
                          <p className="text-sm text-gray-400">
                            {testimonial.position}
                            {testimonial.organization &&
                              ` — ${testimonial.organization}`}
                          </p>
                          <p className="text-xs text-gray-500">
                            {testimonial.country}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {testimonials.length > itemsToShow && (
                <>
                  <button
                    onClick={goToPrev}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -ml-3 bg-slate-800 border border-purple-500/30 rounded-full p-3 shadow-lg z-10 hover:bg-purple-600 hover:text-white transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6 text-white" />
                  </button>

                  <button
                    onClick={goToNext}
                    className="absolute right-0 top-1/2 -translate-y-1/2 -mr-3 bg-slate-800 border border-purple-500/30 rounded-full p-3 shadow-lg z-10 hover:bg-purple-600 hover:text-white transition-colors"
                  >
                    <ChevronRight className="w-6 h-6 text-white" />
                  </button>
                </>
              )}
            </div>
          )}

          {!loading && !error && testimonials.length > itemsToShow && (
            <div className="flex justify-center mt-8 space-x-2">
              {[
                ...Array(Math.max(0, testimonials.length - itemsToShow + 1)),
              ].map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? "bg-purple-500 w-8"
                      : "bg-gray-600 hover:bg-gray-500"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Call to Action */}
        <div className="mb-24">
          <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-2xl p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute w-96 h-96 rounded-full bg-white/10 -top-20 -left-20 blur-3xl animate-pulse"></div>
              <div className="absolute w-96 h-96 rounded-full bg-purple-500/10 bottom-0 right-0 blur-3xl animate-pulse"></div>
            </div>

            <div className="relative z-10 max-w-3xl mx-auto">
              <Sparkles className="w-12 h-12 text-white mx-auto mb-6" />
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Ready to Join Our Success Stories?
              </h2>
              <p className="text-purple-100 text-xl mb-8 leading-relaxed">
                Let's work together to create your own success story with Ditto
                Code Studio.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button className="px-8 py-4 bg-white text-purple-700 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 text-lg hover:scale-105">
                  Start Your Project
                </button>
                <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300 text-lg hover:scale-105">
                  Schedule Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DittoCodeTestimonials;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Briefcase,
  Clock,
  Award,
  ExternalLink,
  Filter,
} from "lucide-react";

const CATEGORIES = [
  "All",
  "Apps",
  "Website",
  "Softwares",
  "Logo",
  "Google ads",
  "InstaAds",
  "Facebook ads",
  "Seo",
  "Other digital marketing services",
];

// raw URL list you provided + wrio-web
const PROJECT_URLS = [
  "https://staylonbeauty.in/",
  "https://training.desiqna.in/",
  "https://coursedesiqna.in/",
  "https://www.codelegal.in/",
  "https://www.lets-code.co.in/",
  "https://letsresource.in/",
  "https://letsremotejob.com/",
  "https://www.nextinvision.in/",
  "https://www.tesodtechnology.com/",
  "https://stock-dashboard-sandy.vercel.app/",
  "https://minutos.shop/",
  "https://minutos.in/",
  "https://admin.minutos.shop/",
  "https://www.vendor.minutos.shop/",
  "https://videsiqna.in/",
  "https://dsa-sheet-roan.vercel.app/",
  "https://nothingbefore.in/",
  "https://skykumb.vercel.app/",
  "https://travelworld.shuence.com/",
  "https://dc-voyawander.vercel.app/",
  "https://devmarket.in/",
  "https://mytravel.bookingcore.co/",
  "https://mellifluous-daifuku-7a7813.netlify.app/",
  "https://book2500-xi.vercel.app/",
  "https://www.shringarkay.com/",
  "https://home-service.onrender.com/",
  "https://full-stack-ecommerce-clothing-web.vercel.app/products",
  "https://mern-ecommerce-frontend-gamma.vercel.app/login",
  "https://binkeyit-full-stack-ydrn.vercel.app/",
  "https://sanjaycatering-git-main-karananus-projects.vercel.app/",
  "https://ddplanner.in/",
  "https://www.tesodtechnology.com/",
  "https://badsha-bangles-g1f2.vercel.app/",
  "https://nation-first9.vercel.app/",
  "https://wrio-web.vercel.app/",
];

// helpers to create readable titles and placeholder images
const getTitleFromUrl = (url) => {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    const namePart = host.split(".")[0];
    // make title nice: replace hyphens/underscores, uppercase words
    return namePart
      .replace(/[-_]/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase())
      .replace(/\d+/g, "")
      .trim();
  } catch {
    return url;
  }
};

const getPlaceholder = (title) =>
  `https://via.placeholder.com/1200x800?text=${encodeURIComponent(title)}`;

// Build the static works array from your URLs
const STATIC_WORKS = PROJECT_URLS.map((url, idx) => {
  const title = getTitleFromUrl(url) || `Project ${idx + 1}`;
  return {
    _id: `w-${idx + 1}`,
    title,
    category: "Website",
    image: getPlaceholder(title),
    description: `Live project — ${url}`,
    createdAt: new Date().toISOString(),
    link: url,
  };
});

const getIconForCategory = (category) => {
  const categoryLower = (category || "").toLowerCase();
  if (categoryLower.includes("website") || categoryLower.includes("web")) {
    return <Briefcase className="w-6 h-6 text-indigo-600" />;
  } else if (categoryLower.includes("ads") || categoryLower.includes("seo")) {
    return <Clock className="w-6 h-6 text-indigo-600" />;
  } else {
    return <Award className="w-6 h-6 text-indigo-600" />;
  }
};

const Works = () => {
  const [works] = useState(STATIC_WORKS);
  const [filteredWorks, setFilteredWorks] = useState(STATIC_WORKS);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const navigate = useNavigate();

  const filterWorks = (category) => {
    setActiveCategory(category);
    if (category === "All") {
      setFilteredWorks(works);
      return;
    }
    const filtered = works.filter((work) => work.category === category);
    setFilteredWorks(filtered);
  };

  return (
    <section className="works-section bg-gradient-to-br from-indigo-50 via-gray-50 to-blue-50 py-24">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Works</h2>
          <div className="w-20 h-1 bg-indigo-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-700 max-w-3xl mx-auto text-lg mb-8">
            Live projects and deployments — click any card to open the site.
          </p>

          {/* Category Filter */}
          <div className="mb-8">
            <div className="flex items-center justify-center mb-4">
              <Filter className="w-5 h-5 text-indigo-600 mr-2" />
              <h3 className="text-lg font-semibold text-gray-800">
                Filter by Category
              </h3>
            </div>

            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => filterWorks(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    activeCategory === category
                      ? "bg-indigo-600 text-white shadow-md"
                      : "bg-white text-gray-700 hover:bg-indigo-100 border border-gray-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Count */}
        {filteredWorks.length > 0 && (
          <div className="mb-6 text-center">
            <p className="text-gray-600">
              Showing {filteredWorks.length} works
              {activeCategory !== "All" && ` in "${activeCategory}"`}
            </p>
          </div>
        )}

        {/* Works Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredWorks.length > 0 ? (
            filteredWorks.map((work, index) => (
              <div
                key={work._id}
                className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl flex flex-col"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Work Image with Overlay */}
                <div className="relative w-full pt-[60%] overflow-hidden">
                  <img
                    src={work.image}
                    alt={work.title}
                    className={`absolute top-0 left-0 w-full h-full object-cover transition-transform duration-700 ${
                      hoveredIndex === index ? "scale-110" : "scale-100"
                    }`}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://via.placeholder.com/600x400?text=Work+Example";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-60"></div>

                  {work.link && (
                    <a
                      href={work.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute bottom-4 right-4 bg-white rounded-full p-2 shadow-md hover:bg-indigo-50 transition-colors"
                    >
                      <ExternalLink className="w-5 h-5 text-indigo-600" />
                    </a>
                  )}
                </div>

                {/* Work Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center mb-4">
                    {getIconForCategory(work.category)}
                    <h3 className="text-xl font-bold text-gray-800 ml-2">
                      {work.title}
                    </h3>
                  </div>

                  <div className="mt-2 mb-4">
                    <span className="inline-block bg-indigo-100 text-indigo-800 text-xs font-medium px-3 py-1 rounded-full">
                      {work.category}
                    </span>
                  </div>

                  <p className="text-gray-500 text-sm mt-auto">
                    {new Date(work.createdAt).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-3 text-center py-16">
              <p className="text-gray-500 text-lg">
                No works found in this category. Try another filter.
              </p>
            </div>
          )}
        </div>

        {/* No Results - Show All Works Button */}
        {filteredWorks.length === 0 && (
          <div className="mt-8 text-center">
            <button
              onClick={() => filterWorks("All")}
              className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition-colors"
            >
              Show All Works
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Works;

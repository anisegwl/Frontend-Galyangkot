import { Link } from "react-router-dom";
import { Clock, Eye, TrendingUp, Calendar, Tag } from "lucide-react";
import ad1 from "../../assets/dashain.gif";

// Convert English numbers → Nepali numbers
const toNepaliNumber = (num) => {
  const nepaliDigits = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
  return num.toString().split("").map(d => nepaliDigits[parseInt(d)] || d).join("");
};

const Sidebar = ({ trendingNews = [], formatDateNepaliExact }) => {
  // Get current Nepali date
  const getCurrentNepaliDate = () => {
    const today = new Date();
    return formatDateNepaliExact(today.toISOString());
  };

  // Category data for quick navigation
  const quickCategories = [
    { name: "समाचार", slug: "samachar", color: "bg-blue-500", icon: "📰" },
    { name: "बिजनेस", slug: "business", color: "bg-green-500", icon: "💼" },
    { name: "खेलकुद", slug: "sports", color: "bg-orange-500", icon: "⚽" },
    { name: "मनोरञ्जन", slug: "entertainment", color: "bg-purple-500", icon: "🎬" },
    { name: "जीवनशैली", slug: "lifestyle", color: "bg-pink-500", icon: "✨" },
  ];

  // Popular tags (can later fetch from backend)
  const popularTags = [
    "राजनीति", "अर्थतन्त्र", "शिक्षा", "स्वास्थ्य", "प्रविधि",
    "कृषि", "पर्यटन", "संस्कृति", "युवा", "महिला"
  ];

  return (
    <aside className="w-full space-y-6">

      {/* Date Widget */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-lg shadow-sm p-4 text-white">
        <div className="flex items-center space-x-2 mb-2">
          <Calendar size={18} />
          <h3 className="font-bold">आजको मिति</h3>
        </div>
        <p className="text-lg font-semibold">{getCurrentNepaliDate()}</p>
        <p className="text-red-100 text-sm">नेपाली पात्रो अनुसार</p>
      </div>

      {/* Quick Categories */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-200 flex items-center">
          <Tag size={18} className="mr-2 text-red-600" />
          श्रेणीहरू
        </h3>
        <div className="grid grid-cols-1 gap-2">
          {quickCategories.map((category) => (
            <Link
              key={category.slug}
              to={`/category/${category.slug}`}
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
            >
              <div className={`w-8 h-8 ${category.color} rounded-full flex items-center justify-center text-white text-sm`}>
                {category.icon}
              </div>
              <span className="font-medium text-gray-700 group-hover:text-red-600">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Trending News */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-200 flex items-center">
          <TrendingUp size={18} className="mr-2 text-red-600" />
          ट्रेन्डिङ समाचार
        </h3>
        <div className="space-y-4">
          {trendingNews.slice(0, 5).map((news, index) => (
            <article key={news._id} className="group">
              <Link to={`/news/${news._id}`} className="flex space-x-3">
                <span className="text-2xl font-bold text-red-600 flex-shrink-0 min-w-[2rem]">
                  {toNepaliNumber(index + 1)}
                </span>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-900 group-hover:text-red-600 transition-colors line-clamp-2 mb-1">
                    {news.title}
                  </h4>
                  <div className="flex items-center text-xs text-gray-500 space-x-2">
                    <Clock size={10} />
                    <span>{formatDateNepaliExact(news.createdAt)}</span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
   

      {/* Popular Tags */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-200">
          लोकप्रिय ट्यागहरू
        </h3>
        <div className="flex flex-wrap gap-2">
          {popularTags.map((tag, index) => (
            <Link
              key={index}
              to={`/tag/${tag}`}
              className="inline-block bg-gray-100 hover:bg-red-50 hover:text-red-600 text-gray-700 px-3 py-1 rounded-full text-sm transition-colors"
            >
              #{tag}
            </Link>
          ))}
        </div>
      </div>

      {/* Ad */}
      <div className="shadow rounded">
        <img
          src={ad1}
          alt="Advertisement"
          className="w-full h-[215px] object-cover rounded"
        />
      </div>

    </aside>
  );
};

export default Sidebar;

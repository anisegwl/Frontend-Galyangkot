import { Link } from "react-router-dom";
import { Clock } from "lucide-react";

const NewsCard = ({ news, size = "normal", categoryNames, formatDate }) => {
  return (
    <Link to={`/news/${news._id}`} className="block">
      <article
        className={`bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group relative flex flex-col ${
          size === "large" ? "md:col-span-2" : ""
        }`}
      >
        {/* Image */}
        {news.image1 && (
          <div
            className={`relative overflow-hidden ${
              size === "large" ? "h-64 md:h-72" : "h-48 md:h-52"
            }`}
          >
            <img
              src={`https://galyangpost.com${news.image1}`}
              alt={news.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute top-3 left-3 pointer-events-none">
              <span className="bg-red-600 text-white px-2 py-1 text-xs font-medium rounded">
                {categoryNames[news.category?.toLowerCase()] || news.category}
              </span>
            </div>
          </div>
        )}

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          <h3
            className={`font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-2 ${
              size === "large" ? "text-xl" : "text-lg"
            }`}
          >
            {news.title}
          </h3>

          {size === "large" && (
            <p className="text-gray-600 text-sm line-clamp-3 mb-3">{news.description}</p>
          )}

          <div className="mt-auto flex items-center text-xs text-gray-500 space-x-4">
            <div className="flex items-center space-x-1">
              <Clock size={12} />
              <span>{formatDate(news.createdAt)}</span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default NewsCard;

import { useEffect, useContext, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { NewsContext } from "../../context/NewsState";
import BreakingNews from "../Homepage/BreakingNews";
import { Clock, ChevronLeft, ChevronRight, Grid, List } from "lucide-react";
import * as bs from "bikram-sambat";

// Grid-style news card
const NewsCard = ({ news, size = "normal", categoryNames, formatDate }) => (
  <Link to={`/news/${news._id}`} className="block">
    <article
      className={`bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group flex flex-col ${
        size === "large" ? "md:col-span-2" : ""
      }`}
    >
      {news.image1 && (
        <div
          className={`relative overflow-hidden ${
            size === "large" ? "h-64 md:h-80" : "h-48 md:h-56"
          }`}
        >
          <img
            src={`https://galyangpost.com${news.image1}`}
            alt={news.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 left-3">
            <span className="bg-red-600 text-white px-2 py-1 text-xs font-medium rounded">
              {categoryNames[news.category?.toLowerCase()] || news.category}
            </span>
          </div>
        </div>
      )}
      <div className="p-4 flex flex-col flex-1">
        <h3
          className={`font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-2 ${
            size === "large" ? "text-xl" : "text-lg"
          }`}
        >
          {news.title}
        </h3>
        {size === "large" && (
          <p className="text-gray-600 text-sm line-clamp-3 mb-3">
            {news.description}
          </p>
        )}
        <div className="mt-auto flex items-center text-xs text-gray-500 space-x-4">
          <Clock size={12} />
          <span>{formatDate(news.createdAt)}</span>
        </div>
      </div>
    </article>
  </Link>
);

// List-style news card
const NewsCardList = ({ news, categoryNames, formatDate }) => (
  <Link to={`/news/${news._id}`} className="block">
    <article className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group flex">
      <div className="w-32 h-24 flex-shrink-0 relative overflow-hidden">
        {news.image1 && (
          <img
            src={`https://galyangpost.com${news.image1}`}
            alt={news.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        )}
      </div>
      <div className="flex-1 p-4">
        <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-2 text-base">
          {news.title}
        </h3>
        <p className="text-gray-600 text-sm line-clamp-2 mb-3">
          {news.description}
        </p>
        <div className="flex items-center text-xs text-gray-500 space-x-2">
          <Clock size={12} />
          <span>{formatDate(news.createdAt)}</span>
        </div>
      </div>
    </article>
  </Link>
);

const CategoryPage = () => {
  const { category } = useParams();
  const { getNews, newsList } = useContext(NewsContext);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState("grid");
  const newsPerPage = 6;

  useEffect(() => {
    getNews();
    setCurrentPage(1); // Reset when category changes
  }, [getNews, category]);

  if (!newsList) return null;

  // Category translations
  const categoryNames = {
    samachar: "समाचार",
    business: "बिजनेस",
    lifestyle: "जीवनशैली",
    entertainment: "मनोरञ्जन",
    sports: "खेलकुद",
  };

  // Convert to Nepali numbers
  const toNepaliNumber = (num) => {
    const digits = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
    return num
      .toString()
      .split("")
      .map((d) => digits[+d] || d)
      .join("");
  };

  // Convert date to Nepali Bikram Sambat
  const toNepalIsoDate = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    const utcMs = d.getTime() + d.getTimezoneOffset() * 60000;
    const offsetMs = (5 * 60 + 45) * 60000;
    return new Date(utcMs + offsetMs)
      .toISOString()
      .split("T")[0]; // YYYY-MM-DD
  };

  const formatDateNepaliExact = (dateStr) => {
    try {
      return bs.toBik_dev(toNepalIsoDate(dateStr));
    } catch {
      return "";
    }
  };

  // Filter + sort news
  const categoryNews = newsList
    .filter((n) => n.category?.toLowerCase() === category?.toLowerCase())
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  if (categoryNews.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-gray-800">
          यस श्रेणीमा कुनै समाचार भेटिएन।
        </h1>
      </div>
    );
  }

  const heroNews = categoryNews[0];
  const restNews = categoryNews.slice(1);

  // Pagination
  const totalPages = Math.ceil(restNews.length / newsPerPage);
  const indexOfLast = currentPage * newsPerPage;
  const indexOfFirst = indexOfLast - newsPerPage;
  const currentNews = restNews.slice(indexOfFirst, indexOfLast);

  const handlePageChange = (num) => {
    setCurrentPage(num);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Trending news for sidebar
  const trendingNews = newsList
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Breaking news ticker */}
      {categoryNews.length > 4 && (
        <BreakingNews headlines={categoryNews.slice(0, 4)} />
      )}

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Page header */}
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            {categoryNames[category?.toLowerCase()] || category}
          </h1>
          <div className="flex items-center bg-white rounded-lg shadow-sm p-1">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-md ${
                viewMode === "grid"
                  ? "bg-red-600 text-white"
                  : "text-gray-600 hover:text-red-600"
              }`}
            >
              <Grid size={18} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-md ${
                viewMode === "list"
                  ? "bg-red-600 text-white"
                  : "text-gray-600 hover:text-red-600"
              }`}
            >
              <List size={18} />
            </button>
          </div>
        </div>

        {/* Main layout */}
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Left content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Hero section */}
            {heroNews && (
              <section>
                <article className="bg-white rounded-lg shadow-sm overflow-hidden group">
                  <Link to={`/news/${heroNews._id}`}>
                    <div className="relative">
                      {heroNews.image1 && (
                        <img
                          src={`https://galyangpost.com${heroNews.image1}`}
                          alt={heroNews.title}
                          className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                      <div className="absolute bottom-6 left-6 right-6 text-white">
                        <span className="bg-red-600 px-3 py-1 text-sm rounded inline-block mb-3">
                          मुख्य समाचार
                        </span>
                        <h1 className="text-3xl font-bold mb-2 group-hover:text-blue-200">
                          {heroNews.title}
                        </h1>
                        <p className="text-gray-200 text-sm line-clamp-2">
                          {heroNews.description}
                        </p>
                        <div className="flex items-center text-xs text-gray-300 mt-3">
                          <Clock size={12} className="mr-1" />
                          {formatDateNepaliExact(heroNews.createdAt)}
                        </div>
                      </div>
                    </div>
                  </Link>
                </article>
              </section>
            )}

            {/* Other news */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-red-600">
                अन्य समाचारहरू
              </h2>
              {currentNews.length > 0 ? (
                <div
                  className={
                    viewMode === "grid"
                      ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                      : "space-y-4"
                  }
                >
                  {currentNews.map((n) =>
                    viewMode === "grid" ? (
                      <NewsCard
                        key={n._id}
                        news={n}
                        categoryNames={categoryNames}
                        formatDate={formatDateNepaliExact}
                      />
                    ) : (
                      <NewsCardList
                        key={n._id}
                        news={n}
                        categoryNames={categoryNames}
                        formatDate={formatDateNepaliExact}
                      />
                    )
                  )}
                </div>
              ) : (
                <p className="text-center text-gray-500 py-10">
                  कुनै अन्य समाचार छैन।
                </p>
              )}
            </section>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="bg-white rounded-lg shadow-sm p-6 flex justify-center">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-1 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50 flex items-center"
                  >
                    <ChevronLeft size={16} /> अघिल्लो
                  </button>
                  {[...Array(totalPages)].map((_, i) => {
                    const page = i + 1;
                    if (Math.abs(page - currentPage) > 2) return null;
                    return (
                      <button
                        key={i}
                        onClick={() => handlePageChange(page)}
                        className={`w-10 h-10 rounded-lg ${
                          currentPage === page
                            ? "bg-red-600 text-white"
                            : "bg-gray-100 hover:bg-gray-200"
                        }`}
                      >
                        {toNepaliNumber(page)}
                      </button>
                    );
                  })}
                  <button
                    onClick={() =>
                      handlePageChange(Math.min(currentPage + 1, totalPages))
                    }
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50 flex items-center"
                  >
                    अर्को <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Trending */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="font-bold text-lg mb-4 border-b pb-2">
                ट्रेन्डिङ समाचार
              </h3>
              <div className="space-y-4">
                {trendingNews.map((n) => (
                  <Link
                    key={n._id}
                    to={`/news/${n._id}`}
                    className="flex gap-3 hover:bg-gray-50 p-2 rounded-lg"
                  >
                    <img
                      src={`https://galyangpost.com${n.image1}`}
                      alt={n.title}
                      className="w-16 h-12 object-cover rounded-md"
                    />
                    <div className="flex-1">
                      <h4 className="text-sm font-medium line-clamp-2">
                        {n.title}
                      </h4>
                      <span className="text-xs text-gray-500">
                        {formatDateNepaliExact(n.createdAt)}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="font-bold text-lg mb-4 border-b pb-2">
                अन्य श्रेणीहरू
              </h3>
              <div className="space-y-2">
                {Object.entries(categoryNames)
                  .filter(([key]) => key !== category)
                  .map(([key, name]) => (
                    <Link
                      key={key}
                      to={`/category/${key}`}
                      className="flex justify-between items-center py-2 px-3 hover:bg-gray-50 rounded-lg"
                    >
                      <span>{name}</span>
                      <span className="text-xs text-gray-400">
                        {toNepaliNumber(
                          newsList.filter(
                            (n) => n.category?.toLowerCase() === key
                          ).length
                        )}
                      </span>
                    </Link>
                  ))}
              </div>
            </div>

            {/* Recent */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="font-bold text-lg mb-4 border-b pb-2">
                हालका समाचार
              </h3>
              <div className="space-y-4">
                {newsList
                  .filter((n) => n._id !== heroNews._id)
                  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                  .slice(0, 4)
                  .map((n) => (
                    <Link
                      key={n._id}
                      to={`/news/${n._id}`}
                      className="flex gap-3 hover:bg-gray-50 p-2 rounded-lg"
                    >
                      <img
                        src={`https://galyangpost.com${n.image1}`}
                        alt={n.title}
                        className="w-16 h-12 object-cover rounded-md"
                      />
                      <div className="flex-1">
                        <h4 className="text-sm font-medium line-clamp-2">
                          {n.title}
                        </h4>
                        <span className="text-xs text-gray-500">
                          {formatDateNepaliExact(n.createdAt)}
                        </span>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;

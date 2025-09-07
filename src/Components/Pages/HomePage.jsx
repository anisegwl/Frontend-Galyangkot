import { useContext, useEffect } from "react";
import BreakingNews from "../Homepage/BreakingNews";
import Sidebar from "../Homepage/Sidebar";
import { NewsContext } from "../../context/NewsState";
import { Link } from "react-router-dom";
import ad1 from "../../assets/ad1.jpg";
import * as bs from "bikram-sambat"; // exact BS conversion
import NewsCard from "../../Cards/NewsCard";

const HomePage = () => {
  const { getNews, newsList } = useContext(NewsContext);

  useEffect(() => {
    getNews();
  }, [getNews]);

  if (!newsList) return null;

  // Sort news by newest first
  const sortedNews = [...newsList].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  const latestNews = sortedNews[0] || null;
  const heroImage = latestNews?.image1 ? `https://galyangpost.com${latestNews.image1}` : null;

  const topBreakingNews = sortedNews
    .filter((news) => news._id !== latestNews?._id)
    .slice(0, 4);

  const featuredNews = sortedNews
    .filter(
      (news) =>
        news._id !== latestNews?._id &&
        !topBreakingNews.find((b) => b._id === news._id)
    )
    .slice(0, 4);

  const usedIds = new Set([
    latestNews?._id,
    ...topBreakingNews.map((n) => n._id),
    ...featuredNews.map((n) => n._id),
  ]);

  const trendingNews = sortedNews.slice(0, 5);

  const categories = ["samachar", "business", "lifestyle", "entertainment", "sports"];
  const categoryNames = {
    samachar: "समाचार",
    business: "बिजनेस",
    lifestyle: "जीवनशैली",
    entertainment: "मनोरञ्जन",
    sports: "खेलकुद",
  };

  const categoryMap = {};
  categories.forEach((cat) => {
    const filtered = sortedNews.filter(
      (news) =>
        news.category?.toLowerCase() === cat.toLowerCase() &&
        !usedIds.has(news._id)
    );
    categoryMap[cat] = filtered.slice(0, 6);
  });

  const toNepalIsoDate = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    const utcMs = d.getTime() + d.getTimezoneOffset() * 60_000;
    const nepalOffsetMs = (5 * 60 + 45) * 60_000;
    const nd = new Date(utcMs + nepalOffsetMs);
    const y = nd.getUTCFullYear();
    const m = String(nd.getUTCMonth() + 1).padStart(2, "0");
    const day = String(nd.getUTCDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  const formatDateNepaliExact = (dateStr) => {
    try {
      const iso = toNepalIsoDate(dateStr);
      if (!iso) return "";
      return bs.toBik_dev(iso);
    } catch {
      return "";
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {topBreakingNews.length > 0 && <BreakingNews headlines={topBreakingNews} />}

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-8 flex justify-center">
          <img src={ad1} alt="Advertisement" className="w-[1000px] h-[300px] rounded-lg shadow-sm mb-10" />
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Left Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Hero Section */}
            {latestNews && (
              <section>
                <article className="md:col-span-2 bg-white rounded-lg shadow-sm overflow-hidden group">
                  <Link to={`/news/${latestNews._id}`}>
                    <div className="relative">
                      {heroImage && (
                        <img
                          src={heroImage}
                          alt={latestNews.title}
                          className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>
                      <div className="absolute bottom-6 left-6 right-6 text-white">
                        <span className="bg-red-600 text-white px-3 py-1 text-sm font-medium rounded mb-3 inline-block">
                          मुख्य समाचार
                        </span>
                        <h1 className="text-3xl font-bold mb-2 group-hover:text-blue-200 transition-colors">
                          {latestNews.title}
                        </h1>
                        <p className="text-gray-200 text-sm line-clamp-2">{latestNews.description}</p>
                        <div className="flex items-center text-xs text-gray-300 mt-3 space-x-4">
                          <div className="flex items-center space-x-1">
                            <span>{formatDateNepaliExact(latestNews.createdAt)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </article>
              </section>
            )}

            {/* Featured News */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-red-600">
                विशेष समाचार
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {featuredNews.map((news, index) => (
                  <NewsCard
                    key={news._id}
                    news={news}
                    size={index === 0 ? "normal" : "normal"}
                    categoryNames={categoryNames}
                    formatDate={formatDateNepaliExact}
                  />
                ))}
              </div>
            </section>

            {/* Category Sections */}
            {categories.map(
              (cat) =>
                categoryMap[cat].length > 0 && (
                  <section key={cat}>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-bold text-gray-900 pb-2 border-b-2 border-red-600">
                        {categoryNames[cat]}
                      </h2>
                      <Link
                        to={`/category/${cat}`}
                        className="text-red-600 hover:text-red-700 font-medium text-sm flex items-center space-x-1"
                      >
                        <span>सबै हेर्नुहोस्</span>
                        <span>→</span>
                      </Link>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                      {categoryMap[cat].slice(0, 6).map((news) => (
                        <NewsCard
                          key={news._id}
                          news={news}
                          categoryNames={categoryNames}
                          formatDate={formatDateNepaliExact}
                        />
                      ))}
                    </div>
                  </section>
                )
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Sidebar
              trendingNews={trendingNews}
              formatDateNepaliExact={formatDateNepaliExact}
              allNews={sortedNews}
              categories={categories}
              categoryNames={categoryNames}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

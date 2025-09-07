import { useParams, Link } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { NewsContext } from "../../context/NewsState";
import * as bs from "bikram-sambat";
import {
  FacebookShareButton,
  FacebookIcon,
  WhatsappShareButton,
  WhatsappIcon,
  ViberShareButton,
  ViberIcon,
} from "react-share";
import { Helmet } from "react-helmet";

const NewsDetail = () => {
  const { id } = useParams();
  const { getNews, newsList } = useContext(NewsContext);
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      await getNews();
      setLoading(false);
    };
    fetchNews();
  }, [getNews]);

  useEffect(() => {
    if (newsList.length > 0) {
      const found = newsList.find((n) => n._id === id);
      setNews(found);
    }
  }, [newsList, id]);

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">लोड हुँदै...</p>
        </div>
      </div>
    );

  if (!news)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="text-6xl text-gray-300 mb-4">📰</div>
          <p className="text-xl text-gray-600">समाचार फेला परेन।</p>
        </div>
      </div>
    );

  const articleUrl = `https://galyangpost.com/news/${news._id}`;
  const image1Src = news.image1 ? `https://galyangpost.com${news.image1}` : null;
  const image2Src = news.image2 ? `https://galyangpost.com${news.image2}` : null;

  const nepaliDateStr = bs.toBik_dev(news.createdAt);
  const paragraphs = news.content.split(/\n+/);
  const insertIndex = Math.min(6, paragraphs.length - 1);

  // Related News (same category)
  let relatedNews = [];
  if (news.category) {
    relatedNews = newsList.filter(
      (n) => n._id !== id && n.category === news.category
    );
  }
  if (relatedNews.length === 0) {
    relatedNews = newsList
      .filter((n) => n._id !== id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

 // Popular News (exclude main news and related news, keep original order)
let popularNews = newsList
  .filter((n) => n._id !== id && !relatedNews.some((r) => r._id === n._id))
  .slice(0, 4); // keep first 4 items after filtering

  const cleanDescription =
    news.summary || news.content.replace(/\n+/g, " ").substring(0, 160);

  return (
    <>
      <Helmet>
        {/* SEO Title + Description */}
        <title>{news.title} - गल्याङपोस्ट</title>
        <meta name="description" content={cleanDescription} />

        {/* Open Graph */}
        <meta property="og:title" content={news.title} />
        <meta property="og:description" content={cleanDescription} />
        <meta property="og:image" content={image1Src} />
        <meta property="og:url" content={articleUrl} />
        <meta property="og:type" content="article" />

        {/* Twitter Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={news.title} />
        <meta name="twitter:description" content={cleanDescription} />
        <meta name="twitter:image" content={image1Src} />

        <link rel="canonical" href={articleUrl} />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Article */}
            <article className="lg:col-span-8">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="p-6 md:p-8">
                  {/* Article Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-gradient-to-r from-red-600 to-red-700 text-white px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wide">
                      गल्याङपोस्ट
                    </span>
                    <div className="flex items-center text-gray-500 text-sm">
                      <svg
                        className="w-4 h-4 mr-2"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                          clipRule="evenodd"
                        ></path>
                      </svg>
                      {nepaliDateStr}
                    </div>
                  </div>

                  <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
                    {news.title}
                  </h1>

                  {/* Social Share */}
                  <div className="flex items-center justify-between border-y py-4 mb-6">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-600 text-sm font-medium">
                        शेयर गर्नुहोस्:
                      </span>
                      <div className="flex gap-2">
                        <FacebookShareButton url={articleUrl} quote={news.title}>
                          <FacebookIcon
                            size={32}
                            round
                            className="hover:scale-110 transition-transform"
                          />
                        </FacebookShareButton>
                        <WhatsappShareButton url={articleUrl} title={news.title}>
                          <WhatsappIcon
                            size={32}
                            round
                            className="hover:scale-110 transition-transform"
                          />
                        </WhatsappShareButton>
                        <ViberShareButton url={articleUrl} title={news.title}>
                          <ViberIcon
                            size={32}
                            round
                            className="hover:scale-110 transition-transform"
                          />
                        </ViberShareButton>
                      </div>
                    </div>
                  </div>

                  {/* Featured Image */}
                  {image1Src && (
                    <div className="mb-8">
                      <img
                        src={image1Src}
                        alt={news.title}
                        className="w-full h-64 md:h-96 object-cover rounded-lg shadow-md"
                      />
                    </div>
                  )}

                  {/* Article Content */}
                  <div className="prose prose-lg max-w-none">
                    {paragraphs.map((para, idx) => (
                      <div key={idx} className="mb-6">
                        <p className="text-gray-800 leading-relaxed text-justify text-base md:text-lg">
                          {para}
                        </p>
                        {image2Src && idx === insertIndex && (
                          <div className="my-8">
                            <img
                              src={image2Src}
                              alt={`${news.title} extra`}
                              className="w-full h-64 md:h-80 object-cover rounded-lg shadow-md"
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Article Footer */}
                  <div className="mt-8 pt-6 border-t">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div className="text-sm text-gray-500 mb-4 md:mb-0">
                        प्रकाशित मिति: {nepaliDateStr}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">शेयर गर्नुहोस्:</span>
                        <div className="flex gap-2">
                          <FacebookShareButton url={articleUrl} quote={news.title}>
                            <FacebookIcon size={24} round />
                          </FacebookShareButton>
                          <WhatsappShareButton url={articleUrl} title={news.title}>
                            <WhatsappIcon size={24} round />
                          </WhatsappShareButton>
                          <ViberShareButton url={articleUrl} title={news.title}>
                            <ViberIcon size={24} round />
                          </ViberShareButton>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              {/* सम्बन्धित समाचार */}
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-red-600 to-red-700 p-4">
                  <h2 className="text-white font-bold text-lg flex items-center">
                    सम्बन्धित समाचार
                  </h2>
                </div>
                <div className="p-4">
                  {relatedNews.slice(0, 5).map((n) => (
                    <Link
                      key={n._id}
                      to={`/news/${n._id}`}
                      className="flex gap-4 hover:bg-red-50 p-3 rounded-lg transition-all duration-200 mb-3 last:mb-0 group"
                    >
                      <div className="flex-shrink-0">
                        {n.image1 ? (
                          <img
                            src={`https://galyangpost.com${n.image1}`}
                            alt={n.title}
                            className="w-20 h-16 md:w-24 md:h-18 object-cover rounded-lg shadow-sm group-hover:shadow-md transition-shadow"
                          />
                        ) : (
                          <div className="w-20 h-16 md:w-24 md:h-18 bg-gray-200 rounded-lg flex items-center justify-center">
                            <svg
                              className="w-8 h-8 text-gray-400"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                                clipRule="evenodd"
                              ></path>
                            </svg>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm md:text-base font-semibold text-gray-900 line-clamp-2 group-hover:text-red-600 transition-colors mb-2">
                          {n.title}
                        </h3>
                        <div className="flex items-center text-xs text-gray-500">
                          {bs.toBik_dev(n.createdAt)}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* लोकप्रिय समाचार */}
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-green-600 to-green-700 p-4">
                  <h2 className="text-white font-bold text-lg flex items-center">
                    लोकप्रिय समाचार
                  </h2>
                </div>
                <div className="p-4">
                  {popularNews.map((n) => (
                    <Link
                      key={n._id}
                      to={`/news/${n._id}`}
                      className="flex gap-4 hover:bg-green-50 p-3 rounded-lg transition-all duration-200 mb-3 last:mb-0 group"
                    >
                      <div className="flex-shrink-0">
                        {n.image1 ? (
                          <img
                            src={`https://galyangpost.com${n.image1}`}
                            alt={n.title}
                            className="w-18 h-14 md:w-20 md:h-16 object-cover rounded-lg shadow-sm group-hover:shadow-md transition-shadow"
                          />
                        ) : (
                          <div className="w-18 h-14 md:w-20 md:h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                            <svg
                              className="w-6 h-6 text-gray-400"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                                clipRule="evenodd"
                              ></path>
                            </svg>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm md:text-base font-semibold text-gray-900 line-clamp-2 group-hover:text-green-600 transition-colors mb-2">
                          {n.title}
                        </h4>
                        <div className="flex items-center text-xs text-gray-500">
                          {bs.toBik_dev(n.createdAt)}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
};

export default NewsDetail;

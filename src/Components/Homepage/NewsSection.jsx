import { Link } from "react-router-dom";

const NewsSection = ({ title, articles }) => {
  if (!articles || articles.length === 0) return null;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold border-b pb-2 border-gray-300">{title}</h2>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
        {articles.map((news) => (
          <div
            key={news._id}
            className="bg-white rounded shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src={news.image ? `https://galyangpost.com${news.image}` : "/fallback.jpg"}
              alt={news.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold mb-2 hover:text-blue-600 transition-colors duration-150">
                <Link to={`/news/${news._id}`}>{news.title}</Link>
              </h3>
              <Link
                to={`/category/${news.category}`}
                className="text-blue-500 text-sm hover:underline"
              >
               थप जानकारी
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsSection;

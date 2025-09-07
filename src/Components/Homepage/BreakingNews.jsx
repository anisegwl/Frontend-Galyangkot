import { Link } from 'react-router-dom';

const BreakingNews = ({ headlines }) => {
  return (
    <div className="w-full bg-white px-4 md:px-20 py-10 space-y-10 text-center">
      {headlines.map((news, index) => (
        <div key={index} className="border-b pb-6 last:border-none">
          {/* Headline */}
          <Link to={`/news/${news._id}`}>
            <h2 className="text-[2rem] md:text-[2.4rem] leading-snug font-extrabold text-gray-900 hover:underline">
              {news.title}
            </h2>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default BreakingNews;

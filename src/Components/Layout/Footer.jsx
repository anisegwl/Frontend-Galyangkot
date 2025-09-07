import React, { useContext } from 'react';
import { NewsContext } from '../../context/NewsState';
import { Facebook, Youtube } from 'lucide-react';
import logo from "../../assets/logo.png";
import { Link } from "react-router-dom";

const nepaliCategoryNames = {
  samachar: "समाचार",
  business: "बिजनेस",
  lifestyle: "जीवनशैली",
  entertainment: "मनोरञ्जन",
  sports: "खेलकुद",
};

const Footer = () => {
  const { newsList } = useContext(NewsContext);

  // Unique categories
  const categories = [...new Set(newsList.map(news => news.category))];

  // Recent 5 news
  const recentNews = newsList
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  // Count news per category
  const categoryCount = categories.reduce((acc, cat) => {
    acc[cat] = newsList.filter(n => n.category === cat).length;
    return acc;
  }, {});

  return (
    <footer className="bg-[#4a3c50] text-white text-sm relative">
      <div className="max-w-screen-xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

        {/* Logo & Info */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 mb-2">
            <Link to="/">
              <img
                src={logo}
                alt="स्याङ्जा दैनिक"
                className="h-10 filter invert w-50 object-contain  "
              />
            </Link>
          </div>
          <p>डिजिटल समाचार पोर्टल</p>
          <p><span className="font-semibold">सम्पादक: </span>टिकाराम अधिकारी</p>
          <p><span className="font-semibold">फोन:</span> +९७७-९८४६१६८०५०</p>
          <p><span className="font-semibold">इमेल:</span> alamdevimultimedia11@gmail.com</p>
          <p><span className="font-semibold">ठेगाना: </span>गल्याङ-०३, स्याङ्जा</p>

          <div className="flex gap-3 mt-2">
            <a href="https://www.facebook.com/galyangpostweekly/about" className="p-2 rounded-full bg-gray-700 hover:bg-blue-500">
              <Facebook size={16} />
            </a>
            <a href="https://youtube.com/@aalamdevimultimedia11?si=WCvMzpP6pmEmmqP_" className="p-2 rounded-full bg-gray-700 hover:bg-blue-500">
              <Youtube size={16} />
            </a>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-col gap-2">
          <h4 className="font-semibold text-lg mb-2">समाचारको वर्ग</h4>
          <ul className="space-y-2 text-gray-300">
            {categories.length > 0 ? (
              categories.map(cat => (
                <li key={cat} title={`यसमा ${categoryCount[cat]} समाचार छन्`}>
                  <a
                    href={`/category/${cat}`}
                    className="hover:text-red-500 transition-colors"
                  >
                    {nepaliCategoryNames[cat] || cat}
                  </a>
                </li>
              ))
            ) : (
              <li className="text-gray-500">अहिलेसम्म कुनै वर्ग छैन</li>
            )}
          </ul>
        </div>

        {/* Recent News */}
        <div className="flex flex-col gap-2">
          <h4 className="font-semibold text-lg mb-2">हालैका समाचार</h4>
          <ul className="space-y-2 text-gray-300">
            {recentNews.length > 0 ? (
              recentNews.map(news => (
                <li key={news._id}>
                  <a
                    href={`/news/${news._id}`}
                    className="hover:text-red-500 transition-colors"
                  >
                    {news.title.length > 50 ? news.title.slice(0, 50) + "..." : news.title}
                  </a>
                </li>
              ))
            ) : (
              <li className="text-gray-500">अहिलेसम्म कुनै समाचार छैन</li>
            )}
          </ul>
        </div>

        {/* Popular Tags */}
        <div className="flex flex-col gap-2">
          <h4 className="font-semibold text-lg mb-2">लोकप्रिय ट्याग</h4>
          <div className="flex flex-wrap gap-2">
            {categories.length > 0 ? (
              categories.map(cat => (
                <a
                  key={cat}
                  href={`/category/${cat}`}
                  title={`यसमा ${categoryCount[cat]} समाचार छन्`}
                  className="px-3 py-1 bg-gray-700 rounded hover:bg-red-500 transition-colors"
                >
                  {nepaliCategoryNames[cat] || cat}
                </a>
              ))
            ) : (
              <span className="text-gray-500">अहिलेसम्म कुनै ट्याग छैन</span>
            )}
          </div>
        </div>

        {/* Newsletter for Large Screens */}
        <div className="hidden lg:flex flex-col gap-3 mt-6 col-span-4">
          <h4 className="font-semibold text-lg mb-2">न्यूजलेटर सदस्यता</h4>
          <p className="text-gray-300 text-sm">दैनिक समाचार सारांश प्राप्त गर्नुहोस्।</p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="तपाईंको इमेल ठेगाना"
              className="flex-1 px-4 py-2 rounded-lg border border-gray-600 bg-[#5a4a63] text-white placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all text-sm"
            />
            <button className="bg-red-600 hover:bg-red-700 text-white font-medium px-4 py-2 rounded-lg text-sm transition-all shadow-md hover:shadow-lg">
              सदस्यता लिनुहोस्
            </button>
          </div>
          <p className="text-gray-400 text-xs mt-1">हामी तपाईंको जानकारी गोप्य राख्नेछौं।</p>
        </div>

      </div>

      {/* Mobile Newsletter (above ad) */}
      <div className="lg:hidden flex flex-col gap-3 mx-6 my-6">
        <h4 className="font-semibold text-lg mb-2">न्यूजलेटर सदस्यता</h4>
        <p className="text-gray-300 text-sm">दैनिक समाचार सारांश प्राप्त गर्नुहोस्।</p>
        <div className="flex flex-col gap-2">
          <input
            type="email"
            placeholder="तपाईंको इमेल ठेगाना"
            className="w-full px-4 py-2 rounded-lg border border-gray-600 bg-[#5a4a63] text-white placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all text-sm"
          />
          <button className="w-full bg-red-600 hover:bg-red-700 text-white font-medium px-4 py-2 rounded-lg text-sm transition-all shadow-md hover:shadow-lg">
            सदस्यता लिनुहोस्
          </button>
        </div>
        <p className="text-gray-400 text-xs mt-1">हामी तपाईंको जानकारी गोप्य राख्नेछौं।</p>
      </div>

      {/* Bottom Bar */}
      <div className="text-center text-sm bg-[#3e3b48] text-gray-400 py-3">
        © 2025 GalyangPost.com, सबै अधिकार सुरक्षित।
      </div>
    </footer>
  );
};

export default Footer;

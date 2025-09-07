import React from "react";
import { Link } from "react-router-dom";

const HeroNews = ({ article }) => {
  const imageSrc = article.image1 ? `https://galyangpost.com${article.image1}` : null;

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md">
      {imageSrc && (
        <img
          src={imageSrc}
          alt={article.title}
          className="w-full max-h-[500px] object-cover mx-auto"
        />
      )}
      <div className="p-4">
        <Link to={`/news/${article._id}`}>
          <h2 className="text-2xl md:text-3xl font-bold hover:underline my-3">
            {article.title}
          </h2>
          <p className="my-3">{article.summary}</p>
        </Link>
      </div>
    </div>
  );
};

export default HeroNews;

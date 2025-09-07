import React, { useContext, useState } from "react";
import { NewsContext } from "../../../context/NewsState";

const AddNews = () => {
  const { addNews } = useContext(NewsContext);

  const [news, setNews] = useState({
    title: "",
    summary: "",
    content: "",
    category: "",
    images: [],
  });

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!news.title || !news.summary || !news.content || !news.category) {
      alert("⚠️ Please fill all fields before submitting!");
      return;
    }

    const formData = new FormData();
    formData.append("title", news.title);
    formData.append("summary", news.summary);
    formData.append("content", news.content);
    formData.append("category", news.category);

    Array.from(news.images).forEach((img) => formData.append("myfile", img));

    const result = await addNews(formData);

    if (result.success) {
      alert("✅ News added successfully!");
      setNews({ title: "", summary: "", content: "", category: "", images: [] });
    } else {
      alert(`❌ Failed to add news: ${result.message}`);
    }
  };

  // Handle input changes
  const handleChange = (e) => {
    if (e.target.type === "file") {
      setNews({ ...news, images: e.target.files });
    } else {
      setNews({ ...news, [e.target.name]: e.target.value });
    }
  };

  return (
    <div className="max-w-3xl mx-auto my-10 p-6 bg-gray-50 rounded-lg shadow-lg font-sans">
      <h3 className="text-2xl font-bold text-center text-gray-700 mb-8 uppercase tracking-wide">
        Add New News
      </h3>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md space-y-5"
      >
        {/* Title */}
        <div>
          <label className="block mb-1 font-semibold text-gray-600">Title</label>
          <input
            type="text"
            name="title"
            value={news.title}
            onChange={handleChange}
            placeholder="Enter news title"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Summary */}
        <div>
          <label className="block mb-1 font-semibold text-gray-600">Summary</label>
          <input
            type="text"
            name="summary"
            value={news.summary}
            onChange={handleChange}
            placeholder="Enter short summary"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Content */}
        <div>
          <label className="block mb-1 font-semibold text-gray-600">Content</label>
          <textarea
            name="content"
            value={news.content}
            onChange={handleChange}
            rows={6}
            placeholder="Enter full news content"
            className="w-full px-4 py-2 border border-gray-300 rounded-md resize-y focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Category */}
        <div>
          <label className="block mb-1 font-semibold text-gray-600">Category</label>
          <select
            name="category"
            value={news.category}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="">-- Select Category --</option>
            <option value="samachar">News</option>
            <option value="business">Business</option>
            <option value="lifestyle">Lifestyle</option>
            <option value="entertainment">Entertainment</option>
            <option value="sports">Sports</option>
          </select>
        </div>

        {/* Images */}
        <div>
          <label className="block mb-1 font-semibold text-gray-600">Images</label>
          <input
            type="file"
            multiple
            name="images"
            onChange={handleChange}
            accept="image/*"
            className="w-full text-gray-600"
          />
          <div className="flex gap-2 flex-wrap mt-3">
            {news.images.length > 0 &&
              Array.from(news.images).map((img, idx) => (
                <img
                  key={idx}
                  src={URL.createObjectURL(img)}
                  alt="preview"
                  className="w-24 h-24 object-cover rounded"
                />
              ))}
          </div>
        </div>

        {/* Submit Button */}
        <div className="text-right">
          <button
            type="submit"
            className="bg-blue-600 text-white font-semibold px-6 py-2 rounded-full shadow-md hover:bg-blue-700 transition-colors"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddNews;

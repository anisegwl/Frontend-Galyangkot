import React, { useContext, useEffect, useState } from "react";
import { NewsContext } from "../../../context/NewsState";
import EditNewsModal from "./EditNews";

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const NewsTable = () => {
  const { newsList, getNews, deleteNews, updateNews } = useContext(NewsContext);
  const [editingNews, setEditingNews] = useState(null);

  useEffect(() => {
    getNews();
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this news?")) {
      deleteNews(id);
    }
  };

  const handleSave = async (updatedData) => {
    await updateNews(editingNews._id, updatedData);
    setEditingNews(null);
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 overflow-x-auto">
      <h2 className="text-xl font-semibold mb-4 text-center">All News</h2>
      {newsList.length > 0 ? (
        <table className="w-full table-auto text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2 px-3">Title</th>
              <th className="py-2 px-3">Category</th>
              <th className="py-2 px-3">Date Added</th>
              <th className="py-2 px-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {newsList.map((news) => (
              <tr key={news._id} className="border-b hover:bg-gray-50">
                <td className="py-2 px-3">{news.title}</td>
                <td className="py-2 px-3">{news.category}</td>
                <td className="py-2 px-3">
                  {news.createdAt ? formatDate(news.createdAt) : "N/A"}
                </td>
                <td className="py-2 px-3 flex justify-end gap-2">
                  <button
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                    onClick={() => setEditingNews(news)}
                  >
                    Edit
                  </button>
                  <button
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    onClick={() => handleDelete(news._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-gray-600">No news available.</p>
      )}

      {editingNews && (
        <EditNewsModal
          news={editingNews}
          onClose={() => setEditingNews(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

export default NewsTable;

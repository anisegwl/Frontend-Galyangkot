import React, { createContext, useState } from "react";

// Create context
export const NewsContext = createContext();

export const NewsState = ({ children }) => {
  const [newsList, setNewsList] = useState([]);

  // Fetch all news
  const getNews = async () => {
    try {
      const res = await fetch("https://galyangpost.com/api/news/getallnews");
      const data = await res.json();
      const mapped = data.map((n) => ({ ...n, _id: n.id.toString() }));
      setNewsList(mapped);
    } catch (error) {
      console.error("Error fetching news:", error);
    }
  };

  // Add news
  const addNews = async (formData) => {
    try {
      const res = await fetch("https://galyangpost.com/api/news/addnews", {
        method: "POST",
        headers: {
          "auth-token": localStorage.getItem("token"),
        },
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        setNewsList((prev) => [...prev, data.news]); // append new news
        return { success: true };
      } else {
        console.error("Add news failed:", data);
        return { success: false, message: data.message };
      }
    } catch (err) {
      console.error("Add news error:", err);
      return { success: false, message: err.message };
    }
  };

  // Delete news
  const deleteNews = async (id) => {
    try {
      const res = await fetch(`https://galyangpost.com/api/news/deletenews/${id}`, {
        method: "DELETE",
        headers: { "auth-token": localStorage.getItem("token") },
      });

      if (res.ok) setNewsList((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      console.error("Error deleting news:", error);
    }
  };

  // Update news
  const updateNews = async (id, updatedData) => {
    try {
      const formData = new FormData();
      Object.keys(updatedData).forEach((key) => {
        if (updatedData[key]) formData.append(key, updatedData[key]);
      });

      const res = await fetch(`https://galyangpost.com/api/news/editnews/${id}`, {
        method: "PUT",
        headers: { "auth-token": localStorage.getItem("token") },
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        setNewsList((prev) =>
          prev.map((item) => (item._id === id ? { ...data.news, _id: id } : item))
        );
      }
    } catch (error) {
      console.error("Error updating news:", error);
    }
  };

  return (
    <NewsContext.Provider value={{ newsList, getNews, addNews, deleteNews, updateNews }}>
      {children}
    </NewsContext.Provider>
  );
};

export default NewsState;

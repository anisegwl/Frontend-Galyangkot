import React, { useState, useRef } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const EditNewsModal = ({ news, onClose, refreshNews }) => {
  const [formData, setFormData] = useState({
    title: news.title || "",
    summary: news.summary || "",
    content: news.content || "",
    category: news.category || "",
    image1: null,
    image2: null,
  });

  const [preview, setPreview] = useState({
    image1: news.image1 ? `https://galyangpost.com${news.image1}` : "",
    image2: news.image2 ? `https://galyangpost.com${news.image2}` : "",
  });

  const [loading, setLoading] = useState(false);
  const isSubmittingRef = useRef(false); // Prevent duplicate submissions

  const handleChange = (e) => {
    const { name, type, files, value } = e.target;

    if (type === "file") {
      const file = files[0];
      setFormData({ ...formData, [name]: file });

      if (file) {
        const url = URL.createObjectURL(file);
        setPreview({ ...preview, [name]: url });
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Prevent duplicate submissions
    if (loading || isSubmittingRef.current) return;
    
    isSubmittingRef.current = true;
    setLoading(true);

    const data = new FormData();
    data.append("title", formData.title);
    data.append("summary", formData.summary);
    data.append("content", formData.content);
    data.append("category", formData.category);

    if (formData.image1) data.append("image1", formData.image1);
    if (formData.image2) data.append("image2", formData.image2);

    try {
      const res = await axios.put(
        `https://galyangpost.com/api/news/editnews/${news._id}`,
        data,
        {
          headers: {
            "auth-token": localStorage.getItem("token"),
            "Content-Type": "multipart/form-data",
          },
          timeout: 30000, // 30 second timeout
        }
      );

      // Only show success toast if request was successful
      if (res.status === 200 || res.status === 201) {
        toast.success(res.data.message || "News updated successfully", { 
          position: "top-center",
          autoClose: 2000,
          toastId: `success-${news._id}` // Prevent duplicate toasts
        });
        
        // Close modal first, then refresh the page
        onClose();
        
        // Refresh the page after a short delay to show the toast
        setTimeout(() => {
          window.location.reload();
        }, 1500);
      }
    } catch (error) {
      console.error("Error updating news:", error);
      
      // More specific error handling
      let errorMessage = "Failed to update news";
      
      if (error.response) {
        // Server responded with error status
        errorMessage = error.response.data?.message || `❌ Server error: ${error.response.status}`;
      } else if (error.request) {
        // Request was made but no response received
        errorMessage = " Network error - please check your connection";
      } else {
        // Something else happened
        errorMessage = " Unexpected error occurred";
      }
      
      toast.error(errorMessage, { 
        position: "top-right",
        autoClose: 5000,
        toastId: `error-${news._id}` // Prevent duplicate toasts
      });
    } finally {
      setLoading(false);
      isSubmittingRef.current = false;
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50"></div>

      {/* Modal */}
      <div className="fixed inset-0 flex justify-center items-center z-50">
        <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-lg relative max-h-[90vh] overflow-y-auto">
          <h2 className="text-xl font-bold mb-4">Edit News</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Title"
              className="w-full border px-3 py-2 rounded"
              required
              disabled={loading}
            />

            <input
              type="text"
              name="summary"
              value={formData.summary}
              onChange={handleChange}
              placeholder="Summary"
              className="w-full border px-3 py-2 rounded"
              required
              disabled={loading}
            />

            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Content"
              rows={6}
              className="w-full border px-3 py-2 rounded"
              required
              disabled={loading}
            />

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              required
              disabled={loading}
            >
              <option value="">Select Category</option>
              <option value="business">Business</option>
              <option value="lifestyle">Lifestyle</option>
              <option value="sports">Sports</option>
              <option value="entertainment">Entertainment</option>
              <option value="samachar">News</option>
            </select>

            {/* Image Previews */}
            <div>
              <label className="block font-semibold mb-1">Main Image</label>
              <input
                type="file"
                name="image1"
                accept="image/*"
                onChange={handleChange}
                disabled={loading}
              />
              {preview.image1 && (
                <img
                  src={preview.image1}
                  alt="Preview 1"
                  className="w-40 h-40 object-cover mt-2 rounded"
                />
              )}
            </div>

            <div>
              <label className="block font-semibold mb-1">Second Image</label>
              <input
                type="file"
                name="image2"
                accept="image/*"
                onChange={handleChange}
                disabled={loading}
              />
              {preview.image2 && (
                <img
                  src={preview.image2}
                  alt="Preview 2"
                  className="w-40 h-40 object-cover mt-2 rounded"
                />
              )}
            </div>

            <div className="flex justify-end gap-3 mt-4">
              <button
                type="button"
                className="bg-gray-400 px-4 py-2 rounded text-white"
                onClick={onClose}
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className={`px-4 py-2 rounded text-white ${
                  loading 
                    ? "bg-gray-400 cursor-not-allowed" 
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {loading ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default EditNewsModal;
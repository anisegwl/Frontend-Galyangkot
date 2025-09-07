import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import NewsState from "./context/NewsState";
import AdminState from "./context/AdminState"; // assuming you have this
import Layout from "./Layout";

function App() {
  return (
    <AdminState>
      <NewsState>
        <Router>
          <Layout />
        </Router>

        {/* Toast notifications container */}
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
      </NewsState>
    </AdminState>
  );
}

export default App;

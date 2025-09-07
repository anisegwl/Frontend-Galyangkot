import React, { useEffect, useContext } from "react";
import { NewsContext } from "../../../context/NewsState";
import NewsTable from "./NewsTable";

const AdminDashboard = () => {
  const { getNews, newsList } = useContext(NewsContext);

  useEffect(() => {
    getNews();
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <DashboardCard title="Total News" value={newsList.length} />
        <DashboardCard title="Total Categories" value="4" />
      </div>
      <NewsTable />
    </>
  );
};

const DashboardCard = ({ title, value }) => (
  <div className="bg-white p-4 rounded-xl shadow">
    <h2 className="text-sm text-gray-500 text-center">{title}</h2>
    <p className="text-2xl font-bold text-center">{value}</p>
  </div>
);

export default AdminDashboard;

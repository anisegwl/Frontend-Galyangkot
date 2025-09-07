// Layout.js
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from './Components/Layout/Navbar';
import Footer from './Components/Layout/Footer';
import TopHeader from './Components/Layout/TopHeader';
import HomePage from './Components/Pages/HomePage';
import NewsDetail from './Components/Pages/NewsDetail';
import CategoryPage from './Components/Pages/CategoryPage';
import AdminLogin from './Components/Pages/Admin/AdminLogin';
import AdminLayout from './Components/Pages/Admin/AdminLayout';
import AdminDashboard from './Components/Pages/Admin/AdminDashboard';
import NewsTable from './Components/Pages/Admin/NewsTable';
import AddNews from './Components/Pages/Admin/AddNews';
import PrivateRoute from "./Components/PrivateRoutes";
import NotFound from './Components/NotFound';
import SearchPage from './Components/Pages/SearchPage';

const ADMIN_PATH = "/thegalyangpostweeklyeditorportal";

const Layout = () => {
  const location = useLocation();

  const isLayoutHidden =
    location.pathname.startsWith(ADMIN_PATH) || location.pathname === "/404";

  return (
    <>
      {!isLayoutHidden && <TopHeader />}
      {!isLayoutHidden && <Navbar />}

      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<HomePage />} />
        <Route path="/news/:id" element={<NewsDetail />} />
        <Route path="/category/:category" element={<CategoryPage />} />
        <Route path="/search" element={<SearchPage />} />

        {/* ADMIN LOGIN */}
        <Route path={`${ADMIN_PATH}/login`} element={<AdminLogin />} />

        {/* PROTECTED ADMIN ROUTES */}
        <Route
          path={ADMIN_PATH}
          element={
            <PrivateRoute>
              <AdminLayout />
            </PrivateRoute>
          }
        >
          {/* Redirect to dashboard */}
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="newslist" element={<NewsTable />} />
          <Route path="add-news" element={<AddNews />} />
        </Route>

        {/* 404 PAGE */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      {!isLayoutHidden && <Footer />}
    </>
  );
};

export default Layout;

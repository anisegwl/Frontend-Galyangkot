import React, { useState, useContext, useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import AdminContext from '../../../context/AdminContext';

const AdminLayout = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const { user, getUser } = useContext(AdminContext);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    if (token && !user) {
      getUser();
    }
  }, [token, user, getUser]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/thegalyangpostweeklyeditorportal/login');
  };

  const activeClass = "bg-gray-200 font-bold";

  return (
    <div className="flex min-h-screen bg-gray-100 text-gray-900">
      <aside className="w-64 bg-white shadow-md hidden md:block">
        <div className="p-6 text-xl font-bold border-b">News Admin</div>
        <nav className="p-4 space-y-4 text-sm">
          <NavLink to="/thegalyangpostweeklyeditorportal/dashboard" className={({ isActive }) => `block py-2 px-3 rounded hover:bg-gray-100 ${isActive ? activeClass : ''}`}>Dashboard</NavLink>
          <NavLink to="/thegalyangpostweeklyeditorportal/newslist" className={({ isActive }) => `block py-2 px-3 rounded hover:bg-gray-100 ${isActive ? activeClass : ''}`}>News List</NavLink>
          <NavLink to="/thegalyangpostweeklyeditorportal/add-news" className={({ isActive }) => `block py-2 px-3 rounded hover:bg-gray-100 ${isActive ? activeClass : ''}`}>Add News</NavLink>
          <NavLink to="/" className={({ isActive }) => `block py-2 px-3 rounded hover:bg-gray-100 ${isActive ? activeClass : ''}`}>Go to Homepage </NavLink>
          <button
            onClick={handleLogout}
            className="w-full text-left py-2 px-3 rounded hover:bg-red-100 text-red-600"
          >
            Logout
          </button>
        </nav>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow p-4 flex justify-between items-center relative h-19">
          <h1 className="text-lg font-semibold">Admin Panel</h1>
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="bg-gray-100 px-3 py-1 rounded-full text-sm"
            >
              {user ? user.name : 'User'}
            </button>
          </div>
        </header>

        <main className="p-6 flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;

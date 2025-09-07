import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const navLinks = [
    { name: "होमपेज", path: "/" },
    { name: "समाचार", path: "/category/samachar" },
    { name: "बिजनेस", path: "/category/business" },
    { name: "जीवनशैली", path: "/category/lifestyle" },
    { name: "मनोरञ्जन", path: "/category/entertainment" },
    { name: "खेलकुद", path: "/category/sports" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim() !== "") {
      navigate(`/search?q=${search}`);
      setSearch("");
      setIsOpen(false);
    }
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <nav className="bg-[#4a3c50] text-white shadow-md border-b h-15 relative z-50">
        <div className="max-w-screen-xl mx-auto px-4 py-3 flex justify-center items-center text-3xl relative">
          {/* Mobile Logo */}
          <div className="md:hidden absolute left-4 mt-8">
            <Link to="/">
              <img
                src={logo}
                alt="स्याङ्जा दैनिक"
                className="h-10 filter invert w-50 object-contain"
              />
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-10 text-[17px] mt-2 items-center flex-grow justify-center mx-2 ">
            {navLinks.map((item, index) => (
              <Link
                key={index}
                to={item.path}
                className="hover:text-blue-100 transition-colors duration-150"
              >
                {item.name}
              </Link>
            ))}

            {/* Search Input at the end */}
            <form
              onSubmit={handleSearch}
              className="ml-auto flex items-center"
            >
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="px-2 py-1 rounded text-black bg-white text-sm"
              />
              <button
                type="submit"
                className="ml-2 px-2 py-1 bg-blue-600 rounded text-white text-sm"
              >
                Search
              </button>
            </form>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden gap-2 absolute right-4 mt-8">
            <button 
              onClick={toggleMenu}
              className="z-50 relative p-2 hover:bg-white hover:bg-opacity-20 rounded-md transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <>
          {/* Background Overlay */}
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
            onClick={() => setIsOpen(false)}
          ></div>

          {/* Mobile Menu */}
          <div className="fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 md:hidden transform transition-transform duration-300 ease-in-out">
            {/* Menu Header */}
            <div className="bg-[#4a3c50] text-white p-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Menu</h2>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white hover:bg-opacity-20 rounded-md transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Menu Content */}
            <div className="p-4">
              {/* Navigation Links */}
              <div className="space-y-1 mb-6">
                {navLinks.map((item, index) => (
                  <Link
                    key={index}
                    to={item.path}
                    className="block py-3 px-4 text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200 border-l-4 border-transparent hover:border-[#4a3c50] hover:text-[#4a3c50] font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              {/* Mobile Search */}
              <div className="border-t pt-4">
                <h3 className="text-sm font-semibold text-gray-600 mb-3">Search</h3>
                <form onSubmit={handleSearch} className="space-y-3">
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search articles..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4a3c50] focus:border-transparent text-gray-800"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#4a3c50] text-white rounded-lg hover:bg-[#5a4c60] transition-colors duration-200 font-medium"
                  >
                    Search
                  </button>
                </form>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Navbar;
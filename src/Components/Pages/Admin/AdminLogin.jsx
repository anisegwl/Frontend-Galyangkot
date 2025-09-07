import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import { toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

const Login = () => {
  const navigate = useNavigate();
  const [credential, setCredential] = useState({
    email: '',
    password: '',
    remember: false,
  });
  const [showPwd, setShowPwd] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = credential;

    if (!email || !password) {
      // toast.error("⚠️ Please enter both email and password.");
      return;
    }

    try {
      const resp = await fetch('https://galyangpost.com/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await resp.json();

      if (!resp.ok || !data.authToken) {
        toast.error(data.error || "Invalid credentials. Please try again.");
        return;
      }

      localStorage.setItem("token", data.authToken);
      toast.success("Login successful!");
      navigate("/thegalyangpostweeklyeditorportal/dashboard");
    } catch (err) {
      console.error('Login error:', err);
      toast.error(" Server error. Please try again later.");
    }
  };

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setCredential({
      ...credential,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] flex flex-col items-center justify-center">
      <div className="text-center mb-4">
        <h1 className="text-2xl text-[#19202D] mb-2 font-semibold">Welcome back</h1>
        <p className="text-[#6E7789]">Sign in to access your account</p>
      </div>

      <div className="w-full max-w-md bg-white rounded-xl shadow-md overflow-hidden">
        <form className="p-6" onSubmit={handleSubmit}>
          <div className="relative mb-4">
            <FaEnvelope className="absolute top-1/2 left-4 transform -translate-y-1/2 text-[#9EA3AE]" />
            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={credential.email}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-3 border border-[#E4E7EB] rounded-md text-sm text-[#19202D] focus:outline-none focus:border-[#8A2AF1]"
            />
          </div>

          <div className="relative mb-4">
            <FaLock className="absolute top-1/2 left-4 transform -translate-y-1/2 text-[#9EA3AE]" />
            <input
              type={showPwd ? 'text' : 'password'}
              name="password"
              placeholder="Password"
              value={credential.password}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-10 py-3 border border-[#E4E7EB] rounded-md text-sm text-[#19202D] focus:outline-none focus:border-[#8A2AF1]"
            />
            <span
              className="absolute top-1/2 right-4 transform -translate-y-1/2 text-[#9EA3AE] cursor-pointer"
              onClick={() => setShowPwd((p) => !p)}
            >
              {showPwd ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <div className="flex items-center justify-between mb-4 text-sm text-[#4A5768]">
            <label className="flex items-center">
              <input
                type="checkbox"
                name="remember"
                checked={credential.remember}
                onChange={handleChange}
                className="mr-2"
              />
              Remember me
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-gray-600 text-white rounded-md text-base font-semibold hover:bg-[#0b0b0b]"
          >
            Log In
          </button>
        </form>
      </div>

    </div>
  );
};

export default Login;

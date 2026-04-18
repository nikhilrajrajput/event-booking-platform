import React, { useContext, useState } from "react";
import { Menu, X } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="bg-gradient-to-b from-slate-900 via-purple-700 to-slate-900 text-white">
      <nav className="flex justify-between items-center px-8 py-4">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          <Link to="/">Event Manager</Link>
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">

          <Link to="/event-detail" className="hover:text-purple-400 transition">
            Event
          </Link>

          {user ? (
            <>
              {/* Dashboard */}
              <Link
                to={user.role === "admin" ? "/dashboard" : "/user-dashboard"}
                className="hover:text-purple-400 transition"
              >
                Dashboard
              </Link>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="hover:text-red-400 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              {/* Login */}
              <Link to="/login" className="hover:text-purple-400 transition">
                Login
              </Link>

              {/* Signup */}
              <Link
                to="/register"
                className="bg-purple-600 px-6 py-2 rounded-lg hover:bg-purple-700 transition"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-8 pb-4 space-y-4">

          <Link
            to="/event-detail"
            className="block hover:text-purple-400"
          >
            Event
          </Link>

          {user ? (
            <>
              <Link
                to={user.role === "admin" ? "/dashboard" : "/user-dashboard"}
                className="block hover:text-purple-400"
              >
                Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="block text-left hover:text-red-400"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="block hover:text-purple-400">
                Login
              </Link>

              <Link
                to="/register"
                className="block bg-purple-600 px-4 py-2 rounded-lg"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default Navbar;
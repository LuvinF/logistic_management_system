import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiLogOut, FiHome, FiPackage, FiUser, FiShield } from 'react-icons/fi';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-primary">
          📦 LogisticsApp
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          {token ? (
            <>
              <Link to="/dashboard" className="text-gray-700 hover:text-primary transition">
                Dashboard
              </Link>
              <Link to="/shipments" className="text-gray-700 hover:text-primary transition">
                My Shipments
              </Link>
              {user.role === 'admin' && (
                <Link to="/admin" className="text-gray-700 hover:text-primary transition flex items-center">
                  <FiShield className="mr-1" /> Admin
                </Link>
              )}
              <div className="flex items-center space-x-3 pl-6 border-l border-gray-200">
                <span className="text-gray-700">{user.name}</span>
                <button
                  onClick={handleLogout}
                  className="bg-danger text-white px-4 py-2 rounded-lg hover:bg-red-600 transition flex items-center"
                >
                  <FiLogOut className="mr-2" /> Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/" className="text-gray-700 hover:text-primary transition">
                Home
              </Link>
              <Link to="/tracking" className="text-gray-700 hover:text-primary transition">
                Track
              </Link>
              <Link to="/login" className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
                Login
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-50 p-4 space-y-2">
          {token ? (
            <>
              <Link to="/dashboard" className="block p-2 text-gray-700 hover:bg-gray-100 rounded">
                Dashboard
              </Link>
              <Link to="/shipments" className="block p-2 text-gray-700 hover:bg-gray-100 rounded">
                My Shipments
              </Link>
              {user.role === 'admin' && (
                <Link to="/admin" className="block p-2 text-gray-700 hover:bg-gray-100 rounded">
                  Admin Panel
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="w-full text-left p-2 text-danger hover:bg-gray-100 rounded"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/tracking" className="block p-2 text-gray-700 hover:bg-gray-100 rounded">
                Track
              </Link>
              <Link to="/login" className="block p-2 text-gray-700 hover:bg-gray-100 rounded">
                Login
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
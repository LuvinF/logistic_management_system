import React from 'react';
import { Link } from 'react-router-dom';
import { FiHome, FiPackage, FiUser, FiMessageSquare, FiUsers, FiBarChart2 } from 'react-icons/fi';

function Sidebar({ isAdmin }) {
  const menuItems = isAdmin
    ? [
        { name: 'Dashboard', icon: FiHome, path: '/dashboard' },
        { name: 'All Shipments', icon: FiPackage, path: '/admin/shipments' },
        { name: 'Users', icon: FiUsers, path: '/admin/users' },
        { name: 'Complaints', icon: FiMessageSquare, path: '/admin/complaints' },
        { name: 'Statistics', icon: FiBarChart2, path: '/admin/stats' },
      ]
    : [
        { name: 'Dashboard', icon: FiHome, path: '/dashboard' },
        { name: 'My Shipments', icon: FiPackage, path: '/shipments' },
        { name: 'Book Shipment', icon: FiPackage, path: '/book-shipment' },
        { name: 'Contacts', icon: FiUser, path: '/contacts' },
        { name: 'Complaints', icon: FiMessageSquare, path: '/my-complaints' },
      ];

  return (
    <aside className="w-64 bg-dark text-white p-6 hidden md:block h-screen sticky top-16">
      <h3 className="text-lg font-bold mb-6">Menu</h3>
      <nav className="space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700 transition"
          >
            <item.icon size={20} />
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
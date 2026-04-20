import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import ShipmentCard from '../components/ShipmentCard';
import api from '../services/api';
import { FiTrendingUp, FiPackage, FiTruck, FiCheckCircle } from 'react-icons/fi';

function DashboardPage() {
  const [shipments, setShipments] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    booked: 0,
    in_transit: 0,
    delivered: 0,
  });
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await api.get('/shipments/my-shipments?limit=5');
      setShipments(response.data.shipments);

      // Calculate stats
      const shipmentList = response.data.shipments;
      setStats({
        total: shipmentList.length,
        booked: shipmentList.filter((s) => s.current_status === 'booked').length,
        in_transit: shipmentList.filter((s) => s.current_status === 'in_transit').length,
        delivered: shipmentList.filter((s) => s.current_status === 'delivered').length,
      });
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-light">
      <Navbar />
      <div className="flex">
        <Sidebar isAdmin={user.role === 'admin'} />

        <main className="flex-1">
          <div className="max-w-6xl mx-auto p-6">
            <h1 className="text-3xl font-bold text-dark mb-8">Welcome, {user.name}!</h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 mb-2">Total Shipments</p>
                    <h3 className="text-3xl font-bold text-dark">{stats.total}</h3>
                  </div>
                  <FiPackage className="w-12 h-12 text-primary opacity-20" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 mb-2">In Transit</p>
                    <h3 className="text-3xl font-bold text-dark">{stats.in_transit}</h3>
                  </div>
                  <FiTruck className="w-12 h-12 text-warning opacity-20" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 mb-2">Delivered</p>
                    <h3 className="text-3xl font-bold text-dark">{stats.delivered}</h3>
                  </div>
                  <FiCheckCircle className="w-12 h-12 text-secondary opacity-20" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 mb-2">Pending</p>
                    <h3 className="text-3xl font-bold text-dark">{stats.booked}</h3>
                  </div>
                  <FiTrendingUp className="w-12 h-12 text-info opacity-20" />
                </div>
              </div>
            </div>

            {/* Recent Shipments */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-dark">Recent Shipments</h2>
                <Link
                  to="/shipments"
                  className="text-primary hover:text-blue-600 font-semibold"
                >
                  View All →
                </Link>
              </div>

              {loading ? (
                <p>Loading...</p>
              ) : shipments.length === 0 ? (
                <p className="text-gray-600 text-center py-8">
                  No shipments yet.{' '}
                  <Link to="/book-shipment" className="text-primary font-semibold">
                    Book your first shipment
                  </Link>
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {shipments.map((shipment) => (
                    <ShipmentCard key={shipment.id} shipment={shipment} />
                  ))}
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link
                to="/book-shipment"
                className="bg-primary text-white p-6 rounded-lg text-center hover:bg-blue-600 transition font-semibold text-lg"
              >
                📦 Book New Shipment
              </Link>
              <Link
                to="/contacts"
                className="bg-secondary text-white p-6 rounded-lg text-center hover:bg-green-600 transition font-semibold text-lg"
              >
                👥 Manage Contacts
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default DashboardPage;
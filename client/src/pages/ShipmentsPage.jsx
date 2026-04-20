import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import ShipmentCard from '../components/ShipmentCard';
import api from '../services/api';
import { FiFilter } from 'react-icons/fi';

function ShipmentsPage() {
  const [shipments, setShipments] = useState([]);
  const [filteredShipments, setFilteredShipments] = useState([]);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    fetchShipments();
  }, []);

  useEffect(() => {
    if (status) {
      setFilteredShipments(
        shipments.filter((s) => s.current_status === status)
      );
    } else {
      setFilteredShipments(shipments);
    }
  }, [status, shipments]);

  const fetchShipments = async () => {
    try {
      const response = await api.get('/shipments/my-shipments');
      setShipments(response.data.shipments);
      setFilteredShipments(response.data.shipments);
    } catch (error) {
      console.error('Error fetching shipments:', error);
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
            <h1 className="text-3xl font-bold text-dark mb-8">My Shipments</h1>

            {/* Filter */}
            <div className="bg-white p-4 rounded-lg shadow-md mb-8 flex items-center gap-4">
              <FiFilter className="text-gray-600" />
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="px-4 py-2 border border-lightGray rounded-lg focus:outline-none focus:border-primary"
              >
                <option value="">All Status</option>
                <option value="booked">Booked</option>
                <option value="picked_up">Picked Up</option>
                <option value="in_transit">In Transit</option>
                <option value="out_for_delivery">Out for Delivery</option>
                <option value="delivered">Delivered</option>
              </select>
            </div>

            {/* Shipments Grid */}
            {loading ? (
              <p>Loading...</p>
            ) : filteredShipments.length === 0 ? (
              <p className="text-center text-gray-600 py-8">No shipments found</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredShipments.map((shipment) => (
                  <ShipmentCard key={shipment.id} shipment={shipment} />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default ShipmentsPage;
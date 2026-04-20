import React, { useState } from 'react';
import { useParams, } from 'react-router-dom';
import Navbar from '../components/Navbar';
import StatusTimeline from '../components/StatusTimeline';
import api from '../services/api';
import { FiSearch } from 'react-icons/fi';

function TrackingPage() {
  const { tracking_number: urlTrackingNumber } = useParams();
  const [trackingNumber, setTrackingNumber] = useState(urlTrackingNumber || '');
  const [shipmentData, setShipmentData] = useState(null);
  const [timeline, setTimeline] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setShipmentData(null);

    try {
      const response = await api.get(`/shipments/track/${trackingNumber}`);
      setShipmentData(response.data.shipment);
      setTimeline(response.data.timeline);
    } catch (err) {
      setError(err.response?.data?.message || 'Shipment not found');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-light">
      <Navbar />

      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h1 className="text-3xl font-bold text-dark mb-6 text-center">
            Track Your Package
          </h1>

          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Enter tracking number (e.g., TRACK-XXXXX-XXXXX)"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                className="w-full px-4 py-3 border-2 border-lightGray rounded-lg focus:outline-none focus:border-primary"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-600 transition flex items-center gap-2 disabled:bg-gray-400"
            >
              <FiSearch /> {loading ? 'Searching...' : 'Search'}
            </button>
          </form>
        </div>

        {error && (
          <div className="bg-red-100 text-danger p-4 rounded-lg mb-8 text-center">
            {error}
          </div>
        )}

        {shipmentData && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 pb-8 border-b border-lightGray">
              <div>
                <h3 className="text-sm font-semibold text-gray-600 mb-2">From</h3>
                <p className="font-semibold text-dark">Sender</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-600 mb-2">To</h3>
                <p className="font-semibold text-dark">{shipmentData.recipient_name}</p>
                <p className="text-gray-600">
                  {shipmentData.recipient_address}, {shipmentData.recipient_city},
                  {shipmentData.recipient_state} {shipmentData.recipient_zip}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-600 mb-2">Tracking Number</h3>
                <p className="font-semibold text-primary text-lg">
                  {shipmentData.tracking_number}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-600 mb-2">Shipment Type</h3>
                <p className="font-semibold text-dark capitalize">
                  {shipmentData.shipment_type}
                </p>
              </div>
            </div>

            <StatusTimeline
              timeline={timeline}
              currentStatus={shipmentData.current_status}
            />

            {shipmentData.proof_of_delivery && (
              <div className="mt-8 p-4 bg-green-50 rounded-lg border border-green-200">
                <h4 className="font-semibold text-secondary mb-2">Proof of Delivery</h4>
                <p className="text-gray-700">{shipmentData.proof_of_delivery}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default TrackingPage;
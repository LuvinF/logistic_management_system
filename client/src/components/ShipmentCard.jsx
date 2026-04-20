import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

function ShipmentCard({ shipment }) {
  const statusColors = {
    booked: 'bg-blue-100 text-blue-800',
    picked_up: 'bg-yellow-100 text-yellow-800',
    in_transit: 'bg-purple-100 text-purple-800',
    out_for_delivery: 'bg-orange-100 text-orange-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-bold text-dark">{shipment.tracking_number}</h3>
          <p className="text-sm text-gray-600">To: {shipment.recipient_name}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[shipment.current_status] || 'bg-gray-100'}`}>
          {shipment.current_status.replace(/_/g, ' ').toUpperCase()}
        </span>
      </div>

      <div className="space-y-2 mb-4 text-sm">
        <p className="text-gray-600">
          📍 {shipment.recipient_city}, {shipment.recipient_state}
        </p>
        <p className="text-gray-600">📦 Type: {shipment.shipment_type}</p>
        <p className="text-gray-600">
          📅 {new Date(shipment.booked_at).toLocaleDateString()}
        </p>
      </div>

      <Link
        to={`/tracking/${shipment.tracking_number}`}
        className="inline-flex items-center text-primary hover:text-blue-600 transition font-semibold"
      >
        Track <FiArrowRight className="ml-2" />
      </Link>
    </div>
  );
}

export default ShipmentCard;
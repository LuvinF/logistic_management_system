import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import ShipmentForm from '../components/ShipmentForm';

function BookShipmentPage() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <div className="min-h-screen bg-light">
      <Navbar />
      <div className="flex">
        <Sidebar isAdmin={user.role === 'admin'} />

        <main className="flex-1">
          <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold text-dark mb-8">Book a New Shipment</h1>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <ShipmentForm
                onSuccess={() => {
                  alert('Shipment booked successfully!');
                  navigate('/shipments');
                }}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default BookShipmentPage;
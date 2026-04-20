import React, { useState } from 'react';
import api from '../services/api';

function ShipmentForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    recipient_name: '',
    recipient_phone: '',
    recipient_email: '',
    recipient_address: '',
    recipient_city: '',
    recipient_state: '',
    recipient_zip: '',
    package_weight: '',
    package_dimensions: '',
    package_description: '',
    shipment_type: 'standard',
    special_instructions: '',
    shipping_cost: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await api.post('/shipments', formData);
      setSuccess(`Shipment booked! Tracking Number: ${response.data.tracking_number}`);
      setFormData({
        recipient_name: '',
        recipient_phone: '',
        recipient_email: '',
        recipient_address: '',
        recipient_city: '',
        recipient_state: '',
        recipient_zip: '',
        package_weight: '',
        package_dimensions: '',
        package_description: '',
        shipment_type: 'standard',
        special_instructions: '',
        shipping_cost: '',
      });
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Error booking shipment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && <div className="bg-red-100 text-danger p-4 rounded-lg">{error}</div>}
      {success && <div className="bg-green-100 text-secondary p-4 rounded-lg">{success}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Recipient Name *
          </label>
          <input
            type="text"
            name="recipient_name"
            value={formData.recipient_name}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-lightGray rounded-lg focus:outline-none focus:border-primary"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Phone *
          </label>
          <input
            type="tel"
            name="recipient_phone"
            value={formData.recipient_phone}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-lightGray rounded-lg focus:outline-none focus:border-primary"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Email
          </label>
          <input
            type="email"
            name="recipient_email"
            value={formData.recipient_email}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-lightGray rounded-lg focus:outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Shipment Type *
          </label>
          <select
            name="shipment_type"
            value={formData.shipment_type}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-lightGray rounded-lg focus:outline-none focus:border-primary"
          >
            <option value="standard">Standard (5-7 days)</option>
            <option value="express">Express (2-3 days)</option>
            <option value="overnight">Overnight</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Address *
        </label>
        <textarea
          name="recipient_address"
          value={formData.recipient_address}
          onChange={handleChange}
          rows="2"
          className="w-full px-4 py-2 border border-lightGray rounded-lg focus:outline-none focus:border-primary"
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            City *
          </label>
          <input
            type="text"
            name="recipient_city"
            value={formData.recipient_city}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-lightGray rounded-lg focus:outline-none focus:border-primary"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            State *
          </label>
          <input
            type="text"
            name="recipient_state"
            value={formData.recipient_state}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-lightGray rounded-lg focus:outline-none focus:border-primary"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Zip Code *
          </label>
          <input
            type="text"
            name="recipient_zip"
            value={formData.recipient_zip}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-lightGray rounded-lg focus:outline-none focus:border-primary"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Weight (kg)
          </label>
          <input
            type="number"
            name="package_weight"
            value={formData.package_weight}
            onChange={handleChange}
            step="0.1"
            className="w-full px-4 py-2 border border-lightGray rounded-lg focus:outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Dimensions
          </label>
          <input
            type="text"
            name="package_dimensions"
            value={formData.package_dimensions}
            onChange={handleChange}
            placeholder="L x W x H"
            className="w-full px-4 py-2 border border-lightGray rounded-lg focus:outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Shipping Cost *
          </label>
          <input
            type="number"
            name="shipping_cost"
            value={formData.shipping_cost}
            onChange={handleChange}
            step="0.01"
            className="w-full px-4 py-2 border border-lightGray rounded-lg focus:outline-none focus:border-primary"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Package Description
        </label>
        <textarea
          name="package_description"
          value={formData.package_description}
          onChange={handleChange}
          rows="3"
          className="w-full px-4 py-2 border border-lightGray rounded-lg focus:outline-none focus:border-primary"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Special Instructions
        </label>
        <textarea
          name="special_instructions"
          value={formData.special_instructions}
          onChange={handleChange}
          rows="2"
          className="w-full px-4 py-2 border border-lightGray rounded-lg focus:outline-none focus:border-primary"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-blue-600 transition disabled:bg-gray-400"
      >
        {loading ? 'Booking...' : 'Book Shipment'}
      </button>
    </form>
  );
}

export default ShipmentForm;
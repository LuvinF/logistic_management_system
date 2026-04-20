import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { FiEdit2, FiTrash2, FiPlus } from 'react-icons/fi';

function ContactsPage() {
  const [contacts, setContacts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    contact_name: '',
    contact_phone: '',
    contact_email: '',
    contact_address: '',
    contact_city: '',
    contact_state: '',
    contact_zip: '',
    is_primary: false,
  });
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await api.get('/contacts');
      setContacts(response.data.contacts);
    } catch (error) {
      console.error('Error fetching contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/contacts/${editingId}`, formData);
        alert('Contact updated successfully');
      } else {
        await api.post('/contacts', formData);
        alert('Contact added successfully');
      }
      fetchContacts();
      setShowForm(false);
      setEditingId(null);
      setFormData({
        contact_name: '',
        contact_phone: '',
        contact_email: '',
        contact_address: '',
        contact_city: '',
        contact_state: '',
        contact_zip: '',
        is_primary: false,
      });
    } catch (error) {
      alert('Error saving contact', error);
    }
  };

  const handleEdit = (contact) => {
    setEditingId(contact.id);
    setFormData(contact);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await api.delete(`/contacts/${id}`);
        fetchContacts();
        alert('Contact deleted successfully');
      } catch (error) {
        alert('Error deleting contact', error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-light">
      <Navbar />
      <div className="flex">
        <Sidebar isAdmin={user.role === 'admin'} />

        <main className="flex-1">
          <div className="max-w-6xl mx-auto p-6">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-bold text-dark">Contacts</h1>
              <button
                onClick={() => {
                  setEditingId(null);
                  setFormData({
                    contact_name: '',
                    contact_phone: '',
                    contact_email: '',
                    contact_address: '',
                    contact_city: '',
                    contact_state: '',
                    contact_zip: '',
                    is_primary: false,
                  });
                  setShowForm(!showForm);
                }}
                className="bg-primary text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-blue-600 transition"
              >
                <FiPlus /> Add Contact
              </button>
            </div>

            {showForm && (
              <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-xl font-bold text-dark mb-4">
                  {editingId ? 'Edit Contact' : 'Add New Contact'}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="contact_name"
                      placeholder="Name"
                      value={formData.contact_name}
                      onChange={handleChange}
                      className="px-4 py-2 border border-lightGray rounded-lg focus:outline-none focus:border-primary"
                      required
                    />
                    <input
                      type="tel"
                      name="contact_phone"
                      placeholder="Phone"
                      value={formData.contact_phone}
                      onChange={handleChange}
                      className="px-4 py-2 border border-lightGray rounded-lg focus:outline-none focus:border-primary"
                      required
                    />
                    <input
                      type="email"
                      name="contact_email"
                      placeholder="Email"
                      value={formData.contact_email}
                      onChange={handleChange}
                      className="px-4 py-2 border border-lightGray rounded-lg focus:outline-none focus:border-primary"
                    />
                    <input
                      type="text"
                      name="contact_city"
                      placeholder="City"
                      value={formData.contact_city}
                      onChange={handleChange}
                      className="px-4 py-2 border border-lightGray rounded-lg focus:outline-none focus:border-primary"
                      required
                    />
                  </div>
                  <textarea
                    name="contact_address"
                    placeholder="Address"
                    value={formData.contact_address}
                    onChange={handleChange}
                    rows="2"
                    className="w-full px-4 py-2 border border-lightGray rounded-lg focus:outline-none focus:border-primary"
                    required
                  />
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="is_primary"
                      checked={formData.is_primary}
                      onChange={handleChange}
                      className="w-4 h-4"
                    />
                    <label className="text-gray-700">Set as primary contact</label>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="bg-primary text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 transition"
                    >
                      {editingId ? 'Update' : 'Add'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="bg-gray-400 text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-500 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {loading ? (
              <p>Loading...</p>
            ) : contacts.length === 0 ? (
              <p className="text-center text-gray-600 py-8">No contacts yet</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {contacts.map((contact) => (
                  <div key={contact.id} className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="font-bold text-dark text-lg mb-2">{contact.contact_name}</h3>
                    <p className="text-gray-600 text-sm mb-1">📞 {contact.contact_phone}</p>
                    {contact.contact_email && (
                      <p className="text-gray-600 text-sm mb-1">📧 {contact.contact_email}</p>
                    )}
                    <p className="text-gray-600 text-sm mb-3">📍 {contact.contact_city}</p>
                    {contact.is_primary && (
                      <span className="bg-green-100 text-secondary text-xs px-2 py-1 rounded mb-3 inline-block">
                        Primary
                      </span>
                    )}
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(contact)}
                        className="flex-1 bg-primary text-white px-3 py-2 rounded-lg text-sm font-semibold hover:bg-blue-600 transition flex items-center justify-center gap-1"
                      >
                        <FiEdit2 size={16} /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(contact.id)}
                        className="flex-1 bg-danger text-white px-3 py-2 rounded-lg text-sm font-semibold hover:bg-red-600 transition flex items-center justify-center gap-1"
                      >
                        <FiTrash2 size={16} /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default ContactsPage;
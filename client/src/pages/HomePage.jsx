import React from 'react';
import { Link } from 'react-router-dom';
import { FiPackage, FiTruck, FiMapPin, FiAward } from 'react-icons/fi';
import Navbar from '../components/Navbar';

function HomePage() {
  return (
    <div className="min-h-screen bg-light">
      <Navbar/>

      {/* Hero Section */}
      <section className='bg-gradient-to-r from-primary to-secondary text-white py-16 md:py-24'>
        <div className='max-w-6xl mx-auto px-4 text-center'>
          <h1 className='text-4xl md:text-5xl font-bold mb-6'>
            Fast & Reliable Logistic
          </h1>
          <p className='text-lg md:text-xl mb-8 opacity-90'>
            Track your packages in real-time with our modern courier managment system
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <Link 
            to='/tracking'
            className='bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition'
            >
             Track Package
            </Link>
            <Link
            to='/login'
            className='bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-primary transition'
            >
            Login
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
     <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-dark mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition text-center">
              <FiTruck className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-bold text-lg text-dark mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Swift and reliable courier services</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition text-center">
              <FiMapPin className="w-12 h-12 text-secondary mx-auto mb-4" />
              <h3 className="font-bold text-lg text-dark mb-2">Real-time Tracking</h3>
              <p className="text-gray-600">Track your package anytime, anywhere</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition text-center">
              <FiPackage className="w-12 h-12 text-warning mx-auto mb-4" />
              <h3 className="font-bold text-lg text-dark mb-2">Safe Handling</h3>
              <p className="text-gray-600">Your packages are handled with care</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition text-center">
              <FiAward className="w-12 h-12 text-info mx-auto mb-4" />
              <h3 className="font-bold text-lg text-dark mb-2">Trusted Service</h3>
              <p className="text-gray-600">Trusted by thousands of customers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className='bg-dark text-white py-12'>
        <div className='max-w-6xl mx-auto px-4 text-center'>
          <p>&copy; 2026 LogisticsApp. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;
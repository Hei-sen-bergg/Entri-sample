import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
 
      <Navbar/>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-12 px-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">About Us</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We are a modern e-commerce platform dedicated to providing the best shopping experience. 
            Our mission is to connect customers with quality products while ensuring secure and 
            seamless transactions.
          </p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-bold mb-4">Quality Products</h3>
              <p className="text-gray-600">We curate the best products from trusted suppliers worldwide.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-bold mb-4">Secure Payments</h3>
              <p className="text-gray-600">Your transactions are protected with industry-standard security.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-bold mb-4">Fast Delivery</h3>
              <p className="text-gray-600">Quick and reliable shipping to get your products to you fast.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default About;

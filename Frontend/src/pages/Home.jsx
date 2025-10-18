import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">

      <Navbar/>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-12 px-4">
        <div className="flex items-center">
          <div className="w-1/2">
            <h1 className="text-6xl font-bold text-gray-900 mb-6">
              Welcome to ultimate shopping experience
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
              Reprehenderit sapiente sed aspernatur vel modi quas, unde repudiandae. 
              Necessitatibus, delectus ad incidunt non dolorem aut soluta rem dolor, 
              id, quia ipsa.
            </p>
          </div>
          <div className="w-1/2 flex justify-center">
            <div className="w-96 h-64 bg-gray-300 rounded-lg flex items-center justify-center">
              <div className="text-gray-500">
                <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;

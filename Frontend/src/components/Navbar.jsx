import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>

         <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">MyZone</h1>
            <nav className="flex items-center space-x-4">
              <Link to="/" className="text-gray-700 hover:text-gray-900">Home</Link>
              <Link to="/about" className="text-gray-700 hover:text-gray-900">About</Link>
              <Link to="/products" className="text-gray-700 hover:text-gray-900">Products</Link>
              <Link 
                to="/login" 
                className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
              >
                Log in
              </Link>
              <Link 
                to="/signup" 
                className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
              >
                Sign up
              </Link>
            </nav>
          </div>
        </div>
      </header>
    </div>
  )
}

export default Navbar
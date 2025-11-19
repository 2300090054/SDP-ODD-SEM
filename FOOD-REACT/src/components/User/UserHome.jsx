import React from 'react';
import { Link } from 'react-router-dom';
import RestaurantIcon from '@mui/icons-material/Restaurant';

const UserHome = () => {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-5" style={{ color: '#198754', fontWeight: 'bold' }}>
        Food Wastage Management System
      </h1>

      {/* 3 Cards */}
      <div className="row justify-content-center">
        <div className="col-md-4 mb-4">
          <div className="card shadow-lg" style={{ border: '2px solid #198754', borderRadius: '15px' }}>
            <div className="card-body text-center">
              <RestaurantIcon style={{ fontSize: 60, color: '#198754' }} />
              <h5 className="card-title mt-3">Available Food List</h5>
              <p className="card-text">Browse donated food items.</p>
              <Link to="/food-available" className="btn btn-success">View</Link>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card shadow-lg" style={{ border: '2px solid #198754', borderRadius: '15px' }}>
            <div className="card-body text-center">
              <RestaurantIcon style={{ fontSize: 60, color: '#198754' }} />
              <h5 className="card-title mt-3">About Us</h5>
              <p className="card-text">Know our mission.</p>
              <Link to="/about" className="btn btn-success">View</Link>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card shadow-lg" style={{ border: '2px solid #198754', borderRadius: '15px' }}>
            <div className="card-body text-center">
              <RestaurantIcon style={{ fontSize: 60, color: '#198754' }} />
              <h5 className="card-title mt-3">Contact Us</h5>
              <p className="card-text">Get in touch.</p>
              <Link to="/contact" className="btn btn-success">View</Link>
            </div>
          </div>
        </div>
      </div>

      {/* LOGIN & REGISTER BUTTONS (NOW VISIBLE!) */}
      <div className="text-center mt-5 p-4 bg-light rounded shadow">
        <h4 className="mb-3">Already have an account?</h4>
        <Link to="/login" className="btn btn-outline-primary btn-lg me-3">Login</Link>
        <Link to="/register-donor" className="btn btn-success btn-lg">Register as Donor</Link>
      </div>
    </div>
  );
};

export default UserHome;
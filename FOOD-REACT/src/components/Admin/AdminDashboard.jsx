import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import DashboardIcon from '@mui/icons-material/Dashboard';

const AdminDashboard = () => {
  const [data, setData] = useState({});

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_BACKEND_URL}/admin/dashboard`)
      .then(res => setData(res.data));
  }, []);

  return (
    <div className="container mt-5">
      <h2>Admin Dashboard</h2>
      <div className="row">
        <div className="col-md-3">
          <div className="card bg-primary text-white">
            <div className="card-body">
              <h5>Total States</h5>
              <p>{data.totalStates || 0}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-secondary text-white">
            <div className="card-body">
              <h5>Total Cities</h5>
              <p>{data.totalCities || 0}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-success text-white">
            <div className="card-body">
              <h5>Total Food Donor</h5>
              <p>{data.totalDonors || 0}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-info text-white">
            <div className="card-body">
              <h5>Total Listed Food</h5>
              <p>{data.totalFoodItems || 0}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-warning text-dark">
            <div className="card-body">
              <h5>New Food Request</h5>
              <p>{data.newRequests || 0}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-danger text-white">
            <div className="card-body">
              <h5>Rejected Food Request</h5>
              <p>{data.rejectedRequests || 0}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-dark text-white">
            <div className="card-body">
              <h5>Completed Food Request</h5>
              <p>{data.completedRequests || 0}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <Link to="/admin/states" className="btn btn-primary me-2">State</Link>
        <Link to="/admin/cities" className="btn btn-primary me-2">City</Link>
        <Link to="/admin/reg-donors" className="btn btn-primary me-2">Reg Food Donor</Link>
        <Link to="/admin/listed-food" className="btn btn-primary me-2">Listed Food</Link>
        <Link to="/admin/food-requests" className="btn btn-primary me-2">Food Request</Link>
        <Link to="/admin/enquiries" className="btn btn-primary me-2">Enquiry</Link>
        
        <Link to="/admin/search-listed-food" className="btn btn-primary me-2">Search Listed Food</Link>
        <Link to="/admin/reports" className="btn btn-primary">Reports</Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
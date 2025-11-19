import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import DashboardIcon from '@mui/icons-material/Dashboard';

const DonorDashboard = () => {
  const [data, setData] = useState({ totalListedFood: 0, totalTakeAway: 0 });

  useEffect(() => {
    const donorId = localStorage.getItem('userId');
    if (donorId) {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/food-items/donor/${donorId}`)
        .then(res => {
          const listed = res.data.length;
          const takeAway = res.data.filter(f => f.status === 'COMPLETED').length;
          setData({ totalListedFood: listed, totalTakeAway: takeAway });
        });
    }
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4" style={{ color: '#198754' }}><DashboardIcon /> Donor Dashboard</h2>
      <div className="row">
        <div className="col-md-6 mb-3">
          <div className="card bg-success text-white shadow">
            <div className="card-body">
              <h5>Total Listed Food</h5>
              <p className="fs-4">{data.totalListedFood}</p>
            </div>
          </div>
        </div>
        <div className="col-md-6 mb-3">
          <div className="card bg-info text-white shadow">
            <div className="card-body">
              <h5>Total Food Take Away</h5>
              <p className="fs-4">{data.totalTakeAway}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <Link to="/donor/list-food" className="btn btn-primary me-2">List Your Food Detail</Link>
        <Link to="/donor/requests" className="btn btn-primary me-2">Request</Link>
        <Link to="/donor/search" className="btn btn-primary">Search</Link>
      </div>
    </div>
  );
};

export default DonorDashboard;
import React, { useState } from 'react';
import axios from 'axios';

const Reports = () => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [donatedFood, setDonatedFood] = useState([]);
  const [registeredDonors, setRegisteredDonors] = useState([]);

  const handleFetchDonatedFood = (e) => {
    e.preventDefault();
    axios.get(`${import.meta.env.VITE_BACKEND_URL}/admin/reports/donated-food?start=${startDate}&end=${endDate}`)
      .then(res => setDonatedFood(res.data));
  };

  const handleFetchRegisteredDonors = () => {
    axios.get(`${import.meta.env.VITE_BACKEND_URL}/admin/reports/registered-donors`)
      .then(res => setRegisteredDonors(res.data));
  };

  return (
    <div className="container mt-5">
      <h2>Reports</h2>
      <div className="mb-4">
        <h4>Donated Food Report</h4>
        <form onSubmit={handleFetchDonatedFood} className="d-flex">
          <input type="date" className="form-control me-2" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />
          <input type="date" className="form-control me-2" value={endDate} onChange={(e) => setEndDate(e.target.value)} required />
          <button type="submit" className="btn btn-primary">Fetch</button>
        </form>
        <table className="table table-striped mt-3">
          <thead>
            <tr>
              <th>ID</th>
              <th>Description</th>
              <th>Quantity</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {donatedFood.map(food => (
              <tr key={food.id}>
                <td>{food.id}</td>
                <td>{food.description}</td>
                <td>{food.quantity}</td>
                <td>{new Date(food.createdDate).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div>
        <h4>Registered Donors Report</h4>
        <button className="btn btn-primary mb-3" onClick={handleFetchRegisteredDonors}>Fetch</button>
        <table className="table table-striped">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {registeredDonors.map(donor => (
              <tr key={donor.id}>
                <td>{donor.id}</td>
                <td>{donor.name}</td>
                <td>{donor.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reports;
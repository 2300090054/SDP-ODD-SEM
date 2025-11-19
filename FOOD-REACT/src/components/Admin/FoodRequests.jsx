import React, { useEffect, useState } from 'react';
import axios from 'axios';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';

const FoodRequests = () => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_BACKEND_URL}/food-requests`)
      .then(res => setRequests(res.data));
  }, []);

  const handleUpdateStatus = (id, status) => {
    axios.put(`${import.meta.env.VITE_BACKEND_URL}/food-requests/${id}/status`, status, { headers: { 'Content-Type': 'text/plain' } })
      .then(() => setRequests(requests.map(r => r.id === id ? { ...r, status } : r)));
  };

  return (
    <div className="container mt-5">
      <h2>Food Requests</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Food Item</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {requests.map(request => (
            <tr key={request.id}>
              <td>{request.id}</td>
              <td>{request.requesterName}</td>
              <td>{request.requesterEmail}</td>
              <td>{request.requesterPhone}</td>
              <td>{request.requesterAddress}</td>
              <td>{request.foodItem ? request.foodItem.description : ''}</td>
              <td>{request.status}</td>
              <td>
                <button className="btn btn-sm btn-success me-2" onClick={() => handleUpdateStatus(request.id, 'COMPLETED')}><CheckIcon /></button>
                <button className="btn btn-sm btn-danger" onClick={() => handleUpdateStatus(request.id, 'REJECTED')}><CloseIcon /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FoodRequests;
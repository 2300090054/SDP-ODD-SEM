import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const RegFoodDonors = () => {
  const [donors, setDonors] = useState([]);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_BACKEND_URL}/users/donors`)
      .then(res => setDonors(res.data));
  }, []);

  const handleDelete = (id) => {
    axios.delete(`${import.meta.env.VITE_BACKEND_URL}/users/${id}`)
      .then(() => setDonors(donors.filter(d => d.id !== id)));
  };

  return (
    <div className="container mt-5">
      <h2>Registered Food Donors</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Address</th>
            <th>City</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {donors.map(donor => (
            <tr key={donor.id}>
              <td>{donor.id}</td>
              <td>{donor.name}</td>
              <td>{donor.email}</td>
              <td>{donor.phone}</td>
              <td>{donor.address}</td>
              <td>{donor.city ? donor.city.name : ''}</td>
              <td>
                <Link to={`/update-profile/${donor.id}`} className="btn btn-sm btn-warning me-2"><EditIcon /></Link>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(donor.id)}><DeleteIcon /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RegFoodDonors;
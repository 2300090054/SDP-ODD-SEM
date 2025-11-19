import React, { useEffect, useState } from 'react';
import axios from 'axios';
import DeleteIcon from '@mui/icons-material/Delete';

const Enquiries = () => {
  const [enquiries, setEnquiries] = useState([]);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_BACKEND_URL}/enquiries`)
      .then(res => setEnquiries(res.data));
  }, []);

  const handleDelete = (id) => {
    axios.delete(`${import.meta.env.VITE_BACKEND_URL}/enquiries/${id}`)
      .then(() => setEnquiries(enquiries.filter(e => e.id !== id)));
  };

  return (
    <div className="container mt-5">
      <h2>Enquiries</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Message</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {enquiries.map(enq => (
            <tr key={enq.id}>
              <td>{enq.id}</td>
              <td>{enq.name}</td>
              <td>{enq.email}</td>
              <td>{enq.message}</td>
              <td>{new Date(enq.createdDate).toLocaleDateString()}</td>
              <td>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(enq.id)}><DeleteIcon /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Enquiries;
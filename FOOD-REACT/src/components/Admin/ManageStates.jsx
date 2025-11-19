import React, { useEffect, useState } from 'react';
import axios from 'axios';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const ManageStates = () => {
  const [states, setStates] = useState([]);
  const [formData, setFormData] = useState({ name: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchStates();
  }, []);

  const fetchStates = () => {
    axios.get(`${import.meta.env.VITE_BACKEND_URL}/states`)
      .then(res => setStates(res.data));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      axios.put(`${import.meta.env.VITE_BACKEND_URL}/states/${editingId}`, formData)
        .then(() => {
          fetchStates();
          setEditingId(null);
          setFormData({ name: '' });
        });
    } else {
      axios.post(`${import.meta.env.VITE_BACKEND_URL}/states`, formData)
        .then(() => {
          fetchStates();
          setFormData({ name: '' });
        });
    }
  };

  const handleEdit = (state) => {
    setFormData({ name: state.name });
    setEditingId(state.id);
  };

  const handleDelete = (id) => {
    axios.delete(`${import.meta.env.VITE_BACKEND_URL}/states/${id}`)
      .then(fetchStates);
  };

  return (
    <div className="container mt-5">
      <h2>Manage States</h2>
      <form onSubmit={handleSubmit} className="mb-4 p-3 border rounded bg-light">
        <div className="mb-3">
          <label>State Name</label>
          <input type="text" className="form-control" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
        </div>
        <button type="submit" className="btn btn-success">{editingId ? 'Update' : 'Add'}</button>
      </form>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {states.map(state => (
            <tr key={state.id}>
              <td>{state.id}</td>
              <td>{state.name}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(state)}><EditIcon /></button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(state.id)}><DeleteIcon /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageStates;
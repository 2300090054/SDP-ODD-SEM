import React, { useEffect, useState } from 'react';
import axios from 'axios';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const ManageCities = () => {
  const [cities, setCities] = useState([]);
  const [states, setStates] = useState([]);
  const [formData, setFormData] = useState({ name: '', state: { id: '' } });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_BACKEND_URL}/states`).then(res => setStates(res.data));
    fetchCities();
  }, []);

  const fetchCities = () => {
    axios.get(`${import.meta.env.VITE_BACKEND_URL}/cities`)
      .then(res => setCities(res.data));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      axios.put(`${import.meta.env.VITE_BACKEND_URL}/cities/${editingId}`, formData)
        .then(() => {
          fetchCities();
          setEditingId(null);
          setFormData({ name: '', state: { id: '' } });
        });
    } else {
      axios.post(`${import.meta.env.VITE_BACKEND_URL}/cities`, formData)
        .then(() => {
          fetchCities();
          setFormData({ name: '', state: { id: '' } });
        });
    }
  };

  const handleEdit = (city) => {
    setFormData({ name: city.name, state: { id: city.state ? city.state.id : '' } });
    setEditingId(city.id);
  };

  const handleDelete = (id) => {
    axios.delete(`${import.meta.env.VITE_BACKEND_URL}/cities/${id}`)
      .then(fetchCities);
  };

  return (
    <div className="container mt-5">
      <h2>Manage Cities</h2>
      <form onSubmit={handleSubmit} className="mb-4 p-3 border rounded bg-light">
        <div className="mb-3">
          <label>City Name</label>
          <input type="text" className="form-control" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
        </div>
        <div className="mb-3">
          <label>State</label>
          <select className="form-select" value={formData.state.id} onChange={(e) => setFormData({ ...formData, state: { id: e.target.value } })} required>
            <option value="">Select State</option>
            {states.map(state => <option key={state.id} value={state.id}>{state.name}</option>)}
          </select>
        </div>
        <button type="submit" className="btn btn-success">{editingId ? 'Update' : 'Add'}</button>
      </form>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>State</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {cities.map(city => (
            <tr key={city.id}>
              <td>{city.id}</td>
              <td>{city.name}</td>
              <td>{city.state ? city.state.name : ''}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(city)}><EditIcon /></button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(city.id)}><DeleteIcon /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageCities;
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const ManagePages = () => {
  const [pages, setPages] = useState([]);
  const [formData, setFormData] = useState({ title: '', content: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchPages();
  }, []);

  const fetchPages = () => {
    axios.get(`${import.meta.env.VITE_BACKEND_URL}/pages`)
      .then(res => setPages(res.data));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      axios.put(`${import.meta.env.VITE_BACKEND_URL}/pages/${editingId}`, formData)
        .then(() => {
          fetchPages();
          setEditingId(null);
          setFormData({ title: '', content: '' });
        });
    } else {
      axios.post(`${import.meta.env.VITE_BACKEND_URL}/pages`, formData)
        .then(() => {
          fetchPages();
          setFormData({ title: '', content: '' });
        });
    }
  };

  const handleEdit = (page) => {
    setFormData({ title: page.title, content: page.content });
    setEditingId(page.id);
  };

  const handleDelete = (id) => {
    axios.delete(`${import.meta.env.VITE_BACKEND_URL}/pages/${id}`)
      .then(fetchPages);
  };

  return (
    <div className="container mt-5">
      <h2>Manage Pages</h2>
      <form onSubmit={handleSubmit} className="mb-4 p-3 border rounded bg-light">
        <div className="mb-3">
          <label>Title</label>
          <input type="text" className="form-control" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
        </div>
        <div className="mb-3">
          <label>Content</label>
          <textarea className="form-control" value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} required />
        </div>
        <button type="submit" className="btn btn-success">{editingId ? 'Update' : 'Add'}</button>
      </form>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Content Preview</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {pages.map(page => (
            <tr key={page.id}>
              <td>{page.id}</td>
              <td>{page.title}</td>
              <td>{page.content.substring(0, 50)}...</td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(page)}><EditIcon /></button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(page.id)}><DeleteIcon /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManagePages;
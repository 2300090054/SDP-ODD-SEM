// src/components/Donor/ListFoodDetail.jsx

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ListFoodDetail = () => {
  const [formData, setFormData] = useState({
    foodType: '',
    description: '',
    quantity: '',
    expiryDate: ''
  });
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const donorId = localStorage.getItem('userId');
    if (!donorId) {
      alert('Please login as donor');
      navigate('/login');
      return;
    }

    const data = new FormData();
    data.append('foodType', formData.foodType);
    data.append('description', formData.description);
    data.append('quantity', formData.quantity);
    data.append('expiryDate', formData.expiryDate);
    data.append('donorId', donorId);
    if (image) data.append('file', image);  // ← matches backend

    try {
      await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/food-items`,
        data,
        { headers: { 'Content-Type': 'multipart/form-data' } }
      );

      alert('Food listed successfully! Now visible to everyone');
      navigate('/food-available');  // ← GO DIRECTLY TO SEE IT!
    } catch (err) {
      alert('Upload failed. Check console.');
      console.error(err);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow">
            <div className="card-body p-5">
              <h2 className="text-center mb-4 text-success fw-bold">List Your Food</h2>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-bold">Food Type</label>
                  <input type="text" className="form-control" required
                    value={formData.foodType}
                    onChange={e => setFormData({...formData, foodType: e.target.value})} />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Description</label>
                  <textarea className="form-control" rows="3" required
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})} />
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-bold">Quantity (persons)</label>
                    <input type="number" min="1" className="form-control" required
                      value={formData.quantity}
                      onChange={e => setFormData({...formData, quantity: e.target.value})} />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-bold">Expiry Date</label>
                    <input type="date" className="form-control" required
                      value={formData.expiryDate}
                      onChange={e => setFormData({...formData, expiryDate: e.target.value})} />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-bold">Food Image (Optional)</label>
                  <input type="file" accept="image/*" className="form-control"
                    onChange={e => setImage(e.target.files[0])} />
                  {image && <small className="text-success">Selected: {image.name}</small>}
                </div>

                <div className="text-center">
                  <button type="submit" className="btn btn-success btn-lg px-5">
                    List Food Now
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListFoodDetail;
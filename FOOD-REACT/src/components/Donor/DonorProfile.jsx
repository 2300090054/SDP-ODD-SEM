// src/components/Donor/DonorProfile.jsx

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const DonorProfile = () => {
  const [profile, setProfile] = useState({
    name: '', email: '', phone: '', address: '', city: { name: '', state: { name: '' } }
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({});
  const navigate = useNavigate();
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    if (!userId) {
      navigate('/login');
      return;
    }

    axios.get(`${import.meta.env.VITE_BACKEND_URL}/users/${userId}`)
      .then(res => {
        setProfile(res.data);
        setEditForm(res.data);
      })
      .catch(() => alert('Failed to load profile'));
  }, [userId, navigate]);

  const handleUpdate = () => {
    axios.put(`${import.meta.env.VITE_BACKEND_URL}/users/${userId}`, editForm)
      .then(res => {
        setProfile(res.data);
        setIsEditing(false);
        alert('Profile updated successfully!');
      })
      .catch(() => alert('Update failed'));
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-lg border-0">
            <div className="card-header bg-primary text-white text-center">
              <h3>My Profile</h3>
            </div>
            <div className="card-body p-5">
              {!isEditing ? (
                <>
                  <div className="text-center mb-4">
                    <div className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center"
                         style={{ width: '120px', height: '120px', fontSize: '50px' }}>
                      {profile.name.charAt(0).toUpperCase()}
                    </div>
                  </div>

                  <div className="row g-4">
                    <div className="col-12"><strong>Name:</strong> {profile.name}</div>
                    <div className="col-12"><strong>Email:</strong> {profile.email}</div>
                    <div className="col-12"><strong>Phone:</strong> {profile.phone}</div>
                    <div className="col-12"><strong>Address:</strong> {profile.address}</div>
                    <div className="col-12">
                      <strong>Location:</strong> {profile.city?.name}, {profile.city?.state?.name}
                    </div>
                    <div className="col-12"><strong>User ID:</strong> {userId}</div>
                  </div>

                  <div className="text-center mt-4">
                    <button className="btn btn-warning btn-lg" onClick={() => setIsEditing(true)}>
                      Edit Profile
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <h4 className="text-center mb-4">Edit Profile</h4>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label>Name</label>
                      <input className="form-control" value={editForm.name || ''} 
                        onChange={e => setEditForm({...editForm, name: e.target.value})} />
                    </div>
                    <div className="col-md-6">
                      <label>Phone</label>
                      <input className="form-control" value={editForm.phone || ''} 
                        onChange={e => setEditForm({...editForm, phone: e.target.value})} />
                    </div>
                    <div className="col-12">
                      <label>Address</label>
                      <textarea className="form-control" rows="3" value={editForm.address || ''} 
                        onChange={e => setEditForm({...editForm, address: e.target.value})} />
                    </div>
                  </div>
                  <div className="text-center mt-4">
                    <button className="btn btn-success me-3" onClick={handleUpdate}>Save Changes</button>
                    <button className="btn btn-secondary" onClick={() => setIsEditing(false)}>Cancel</button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonorProfile;
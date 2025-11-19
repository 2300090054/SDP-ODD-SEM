// src/components/User/FoodAvailableList.jsx

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast'; // ← Install once: npm install react-hot-toast

const FoodAvailableList = () => {
  const [foodItems, setFoodItems] = useState([]);
  const navigate = useNavigate();
  const userId = localStorage.getItem('userId');

  const loadFood = () => {
    axios.get(`${import.meta.env.VITE_BACKEND_URL}/food-items`)
      .then(res => {
        const available = res.data.filter(item => item.status === 'AVAILABLE');
        setFoodItems(available);
      });
  };

  // Check for accepted requests every 5 seconds
  useEffect(() => {
    loadFood();
    const interval = setInterval(() => {
      if (userId) {
        axios.get(`${import.meta.env.VITE_BACKEND_URL}/food-requests/user/${userId}`)
          .then(res => {
            res.data.forEach(req => {
              if (req.status === 'ACCEPTED' && !req.notified) {
                toast.success(`Your request for "${req.foodItem.foodType}" has been ACCEPTED!`, {
                  duration: 8000,
                  icon: 'Food Delivered',
                });
                // Mark as notified (optional: save in DB)
              }
            });
          });
      }
      loadFood(); // Refresh available food too
    }, 5000);

    return () => clearInterval(interval);
  }, [userId]);

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Available Food</h2>
      <div className="row">
        {foodItems.map(item => (
          <div key={item.id} className="col-md-4 mb-4">
            <div className="card shadow h-100">
              {item.imagePath ? (
                <img src={`http://localhost:8080${item.imagePath}`} className="card-img-top" style={{height:'220px', objectFit:'cover'}} />
              ) : (
                <div className="bg-light text-center py-5">No Image</div>
              )}
              <div className="card-body d-flex flex-column">
                <h5>{item.foodType}</h5>
                <p>{item.description}</p>
                <p><strong>Quantity:</strong> {item.quantity} persons</p>
                <Link to={`/request-food/${item.id}`} className="btn btn-success mt-auto">
                  Request Food
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FoodAvailableList;
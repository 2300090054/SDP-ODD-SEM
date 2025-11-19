// src/components/User/AvailableFood.jsx

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AvailableFood = () => {
  const [foods, setFoods] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:8080/api/food-items')
      .then(res => res.json())
      .then(data => setFoods(data.filter(f => (f.availableQuantity || f.quantity) > 0)));
  }, []);

  const handleRequest = (foodId) => {
    navigate(`/request-food/${foodId}`);
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-5 text-success fw-bold display-5">
        Available Food Donations ({foods.length})
      </h2>

      <div className="row g-4">
        {foods.map(food => (
          <div key={food.id} className="col-md-6 col-lg-4">
            <div className="card h-100 shadow-lg border-0">
              <img
                src={`http://localhost:8080${food.imagePath}`}
                alt={food.foodType}
                className="card-img-top"
                style={{ height: "240px", objectFit: "cover" }}
                onError={(e) => e.target.src = "https://i.imgur.com/8RmJty5.png"}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title text-success fw-bold">{food.foodType}</h5>
                <p className="text-muted">{food.description}</p>
                <div className="mt-auto">
                  <p className="mb-2">
                    <strong>Available:</strong> {food.availableQuantity || food.quantity} persons
                  </p>
                  <p className="mb-3 text-muted small">
                    Donor: {food.donor?.name || "Anonymous"}
                  </p>
                  <button
                    onClick={() => handleRequest(food.id)}
                    className="btn btn-success w-100 fw-bold"
                  >
                    Request This Food
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {foods.length === 0 && (
        <div className="text-center py-5">
          <h4 className="text-muted">No food available right now. Check back later!</h4>
        </div>
      )}
    </div>
  );
};

export default AvailableFood;
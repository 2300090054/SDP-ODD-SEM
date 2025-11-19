// src/components/Admin/ListedFood.jsx

import React, { useEffect, useState } from 'react';

const ListedFood = () => {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8080/api/food-items')
      .then(res => res.json())
      .then(data => {
        setFoods(data);
        console.log("Admin Food Loaded:", data);
      })
      .catch(err => console.log("Error:", err));
  }, []);

  return (
    <div className="container mt-4">
      <h3 className="text-danger mb-4">All Listed Food ({foods.length})</h3>

      {foods.length === 0 ? (
        <p className="text-center text-muted fs-4">No food listed yet.</p>
      ) : (
        <div className="row g-4">
          {foods.map(food => (
            <div key={food.id} className="col-md-6 col-lg-4">
              <div className="card h-100 shadow">
                <img
                  src={`http://localhost:8080${food.imagePath}`}
                  alt={food.foodType}
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "cover" }}
                  onError={(e) => e.target.src = "https://i.imgur.com/8RmJty5.png"}
                />
                <div className="card-body">
                  <h5 className="text-primary">{food.foodType}</h5>
                  <p className="text-muted small">{food.description}</p>
                  <p><strong>Donor:</strong> {food.donor?.name || "Unknown"}</p>
                  <p><strong>Available:</strong> {food.availableQuantity || food.quantity} / {food.quantity}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ListedFood;
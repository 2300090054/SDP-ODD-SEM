// src/components/User/RequestFood.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const RequestFood = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [food, setFood] = useState(null);

  // USER INPUT FIELDS (manual typing)
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  // Load selected food item
  useEffect(() => {
    fetch(`${import.meta.env.VITE_BACKEND_URL}/food-items/${id}`)
      .then(res => res.json())
      .then(data => setFood(data))
      .catch(() => toast.error("Food not found"));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!name.trim() || !email.trim() || !phone.trim() || !address.trim()) {
      toast.error("All fields are required!");
      return;
    }

    const requestData = {
      requesterName: name.trim(),
      requesterEmail: email.trim(),
      requesterPhone: phone.trim(),
      requesterAddress: address.trim(),
      requestedQuantity: Number(quantity),
      foodItem: { id: Number(id) },
      status: "PENDING"
    };

    if (message.trim()) {
      requestData.requesterAddress += " | Note: " + message.trim();
    }

    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/food-requests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestData)
      });

      if (!res.ok) {
        return toast.error("Request failed. Try again.");
      }

      toast.success("Food request sent successfully!");
      navigate("/my-requests");
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong!");
    }
  };

  if (!food) return <h3 className="text-center mt-5">Loading...</h3>;

  const maxQty = food.availableQuantity ?? food.quantity ?? 1;

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow">
            <div className="card-body p-5">

              <h2 className="text-center mb-4 text-success">Request Food</h2>

              <div className="text-center mb-4">
                <img
                  src={`http://localhost:8080${food.imagePath || ""}`}
                  alt={food.foodType}
                  className="rounded"
                  style={{ width: "300px", height: "200px", objectFit: "cover" }}
                />
                <h4 className="mt-3">{food.foodType}</h4>
                <p>{food.description}</p>
                <p><strong>Available:</strong> {maxQty} persons</p>
              </div>

              <form onSubmit={handleSubmit}>

                {/* USER INPUT FIELDS */}
                <div className="mb-3">
                  <label className="form-label">Your Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Your Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Your Phone</label>
                  <input
                    type="text"
                    className="form-control"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Your Address</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  ></textarea>
                </div>

                {/* Quantity */}
                <div className="mb-3">
                  <label className="form-label">How many persons?</label>
                  <input
                    type="number"
                    className="form-control"
                    min="1"
                    max={maxQty}
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    required
                  />
                </div>

                {/* Message */}
                <div className="mb-3">
                  <label className="form-label">Message to Donor (Optional)</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="e.g. I need this for my family..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  ></textarea>
                </div>

                <div className="text-center">
                  <button className="btn btn-success btn-lg px-5" type="submit">
                    Send Request
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-lg px-5 ms-3"
                    onClick={() => navigate(-1)}
                  >
                    Cancel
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

export default RequestFood;

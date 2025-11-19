// src/components/Admin/AdminSearchListedFood.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

/**
 * AdminSearchListedFood
 * - Loads all food items from backend and allows:
 *   - client-side search by food type, description, donor name
 *   - quick search by Request Number using admin endpoint: /api/admin/search-food-request?requestNumber=...
 *
 * Replace or extend fetch URLs if your backend paths differ.
 */
const AdminSearchListedFood = () => {
  const [foods, setFoods] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [query, setQuery] = useState("");
  const [requestNumber, setRequestNumber] = useState("");
  const [requestResult, setRequestResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const BACKEND = import.meta.env.VITE_BACKEND_URL || "http://localhost:8080/api";

  useEffect(() => {
    setLoading(true);
    fetch(`${BACKEND}/food-items`)
      .then(res => res.json())
      .then(data => {
        setFoods(Array.isArray(data) ? data : []);
        setFiltered(Array.isArray(data) ? data : []);
      })
      .catch(err => {
        console.error("Could not load food items:", err);
        setFoods([]);
        setFiltered([]);
      })
      .finally(() => setLoading(false));
  }, [BACKEND]);

  useEffect(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      setFiltered(foods);
      return;
    }
    setFiltered(
      foods.filter(f =>
        (f.foodType || "").toLowerCase().includes(q) ||
        (f.description || "").toLowerCase().includes(q) ||
        (f.donor?.name || "").toLowerCase().includes(q)
      )
    );
  }, [query, foods]);

  const handleRequestSearch = async () => {
    if (!requestNumber) return;
    try {
      const res = await fetch(`${BACKEND}/admin/search-food-request?requestNumber=${encodeURIComponent(requestNumber)}`);
      if (!res.ok) {
        const text = await res.text().catch(() => null);
        throw new Error(text || `Status ${res.status}`);
      }
      const data = await res.json();
      setRequestResult(data);
    } catch (err) {
      console.error("Request lookup failed:", err);
      setRequestResult({ error: "Not found or server error. See console." });
    }
  };

  return (
    <div className="container my-5">
      <h2 className="text-primary mb-3">Search Listed Food</h2>

      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <input
            className="form-control"
            placeholder="Search by food type, description, or donor name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <input
            className="form-control"
            placeholder="Search by request number (admin)"
            value={requestNumber}
            onChange={(e) => setRequestNumber(e.target.value)}
          />
        </div>

        <div className="col-md-3 d-flex gap-2">
          <button className="btn btn-outline-primary w-100" onClick={() => { setQuery(""); setRequestResult(null); }}>
            Reset
          </button>
          <button className="btn btn-primary w-100" onClick={handleRequestSearch}>
            Find Request
          </button>
        </div>
      </div>

      {requestResult && (
        <div className="mb-4">
          <h5>Request Lookup Result</h5>
          {requestResult.error ? (
            <div className="alert alert-warning">{requestResult.error}</div>
          ) : (
            <div className="card p-3">
              <p><strong>Request ID:</strong> {requestResult.id}</p>
              <p><strong>Requester:</strong> {requestResult.requesterName} ({requestResult.requesterPhone})</p>
              <p><strong>Quantity:</strong> {requestResult.requestedQuantity}</p>
              <p><strong>Status:</strong> {requestResult.status}</p>
              <p><strong>Food:</strong> {requestResult.foodItem?.foodType} — {requestResult.foodItem?.description}</p>
              <p><strong>Donor:</strong> {requestResult.foodItem?.donor?.name || "N/A"}</p>
            </div>
          )}
        </div>
      )}

      <hr />

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0">Results ({filtered.length})</h5>
        <small className="text-muted">Click food type to open donor or request pages</small>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"/>
        </div>
      ) : filtered.length === 0 ? (
        <div className="alert alert-info">No items found.</div>
      ) : (
        <div className="row g-4">
          {filtered.map(item => (
            <div key={item.id} className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm">
                {item.imagePath ? (
                  <img src={`http://localhost:8080${item.imagePath}`} alt={item.foodType} className="card-img-top" style={{height:200, objectFit:'cover'}} onError={(e)=>e.target.src="https://i.imgur.com/8RmJty5.png"} />
                ) : (
                  <div className="bg-light text-center py-5">No Image</div>
                )}
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">
                    <Link to={`/admin/listed-food`} className="text-success text-decoration-none">{item.foodType}</Link>
                  </h5>
                  <p className="text-muted small">{item.description}</p>
                  <p className="mb-1"><strong>Available:</strong> {item.availableQuantity ?? item.quantity}</p>
                  <p className="mb-1 text-muted small">Donor: {item.donor?.name || "Anonymous"}</p>
                  <div className="mt-auto d-flex gap-2">
                    <Link to={`/admin/listed-food`} className="btn btn-sm btn-outline-primary">Open</Link>
                    <a href={`mailto:${item.donor?.email || ""}`} className="btn btn-sm btn-outline-secondary">Contact</a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminSearchListedFood;

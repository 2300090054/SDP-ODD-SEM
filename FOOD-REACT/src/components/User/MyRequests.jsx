// src/components/User/MyRequests.jsx
import React, { useEffect, useState } from "react";

/**
 * MyRequests
 * - Fetches requests in this order:
 *   1) if localStorage.userPhone exists -> GET /food-requests/my?phone=...
 *   2) else if localStorage.userId exists -> GET /food-requests/user/{userId}
 *   3) else -> GET /food-requests  (fallback; useful in dev/testing)
 *
 * - Renders requests as cards (no raw JSON UI).
 * - Handles missing fields gracefully.
 */

const MyRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [source, setSource] = useState(""); // shows which endpoint was used

  const phone = (localStorage.getItem("userPhone") || "").trim();
  const userIdRaw = (localStorage.getItem("userId") || "").trim();
  const userId = userIdRaw ? Number(userIdRaw) : null;

  const backendBase = import.meta.env.VITE_BACKEND_URL || "http://localhost:8080/api";

  const loadRequests = async () => {
    setLoading(true);
    setError(null);
    setRequests([]);

    try {
      // 1) by phone (preferred if available)
      if (phone) {
        setSource(`phone:${phone}`);
        const res = await fetch(`${backendBase}/food-requests/my?phone=${encodeURIComponent(phone)}`);
        if (!res.ok) throw new Error(`Status ${res.status}`);
        const data = await res.json();
        setRequests(Array.isArray(data) ? data : []);
        setLoading(false);
        return;
      }

      // 2) by user id
      if (userId) {
        setSource(`userId:${userId}`);
        const res = await fetch(`${backendBase}/food-requests/user/${userId}`);
        if (!res.ok) throw new Error(`Status ${res.status}`);
        const data = await res.json();
        setRequests(Array.isArray(data) ? data : []);
        setLoading(false);
        return;
      }

      // 3) fallback: fetch all (developer/testing mode)
      setSource("all");
      const res = await fetch(`${backendBase}/food-requests`);
      if (!res.ok) throw new Error(`Status ${res.status}`);
      const data = await res.json();
      setRequests(Array.isArray(data) ? data : []);
      setLoading(false);
    } catch (err) {
      console.error("Load requests error:", err);
      setError("Failed to load requests. Check backend or network.");
      setRequests([]);
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
    const interval = setInterval(loadRequests, 10000); // refresh every 10s
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formatDate = (d) => {
    if (!d) return "—";
    try { return new Date(d).toLocaleDateString("en-IN"); }
    catch { return d; }
  };

  const badgeClass = (status = "") => {
    const s = (status || "").toUpperCase();
    if (s === "COMPLETED") return "bg-dark";
    if (s === "REJECTED") return "bg-danger";
    if (s === "PENDING") return "bg-warning";
    return "bg-secondary";
  };

  return (
    <div className="container my-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-primary fw-bold">My Food Requests</h2>

        <div className="d-flex align-items-center gap-2">
          <small className="text-muted me-2">source: <strong>{source || "loading..."}</strong></small>
          <button className="btn btn-outline-primary btn-sm" onClick={loadRequests}>Refresh</button>
        </div>
      </div>

      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-success" role="status"><span className="visually-hidden">Loading...</span></div>
          <p className="mt-2">Loading requests...</p>
        </div>
      )}

      {!loading && requests.length === 0 && !error && (
        <div className="text-center py-5">
          <h4 className="text-muted">No requests yet</h4>
          <a href="/food-available" className="btn btn-success mt-3">Browse Available Food</a>
        </div>
      )}

      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      {!loading && requests.length > 0 && (
        <div className="row g-4">
          {requests.map(req => {
            const food = req.foodItem || {};
            const imgSrc = food.imagePath ? `http://localhost:8080${food.imagePath}` : "https://i.imgur.com/8RmJty5.png";

            return (
              <div key={req.id} className="col-md-6 col-lg-4">
                <div className="card h-100 shadow-sm">
                  {/* Image */}
                  <img
                    src={imgSrc}
                    alt={food.foodType || "Food"}
                    className="card-img-top"
                    style={{ height: 200, objectFit: "cover" }}
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://i.imgur.com/8RmJty5.png"; }}
                  />

                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{food.foodType || "Unknown Food"}</h5>

                    <p className="text-muted small mb-1">
                      Requested by: <strong>{req.requesterName || ""}</strong>
                    </p>

                    <p className="mb-1"><strong>Phone:</strong> {req.requesterPhone || ""}</p>

                    <p className="mb-1"><strong>Quantity:</strong> {req.requestedQuantity ? `${req.requestedQuantity} persons` : "—"}</p>

                    <p className="mb-3 text-muted small"><strong>Date:</strong> {formatDate(req.createdDate)}</p>

                    <div className="mt-auto">
                      <span className={`badge ${badgeClass(req.status)} fs-6 px-3 py-2 text-uppercase`}>
                        {req.status || "PENDING"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyRequests;

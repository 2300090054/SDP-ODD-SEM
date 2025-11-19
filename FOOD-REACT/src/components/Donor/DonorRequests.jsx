// src/components/Donor/DonorRequests.jsx

import React, { useEffect, useState } from 'react';
import axios from 'axios';

const DonorRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let donorId = localStorage.getItem('userId');

    // Fallback donor ID (change as per your DB)
    if (!donorId || donorId === 'null' || donorId === 'undefined') {
      donorId = "2";
      console.log("Demo Mode: Using fallback donor ID =", donorId);
    }

    setLoading(true);

    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/food-items/donor/${donorId}`)
      .then(res => {
        if (!res.data || res.data.length === 0) {
          setRequests([]);
          setLoading(false);
          return;
        }

        const foodIds = res.data.map(f => f.id);

        const promises = foodIds.map(id =>
          axios.get(`${import.meta.env.VITE_BACKEND_URL}/food-requests/food-item/${id}`)
        );

        Promise.all(promises)
          .then(responses => {
            const allRequests = responses.flatMap(r => r.data);
            setRequests(allRequests);
            setLoading(false);
          })
          .catch(() => setLoading(false));
      })
      .catch(() => {
        console.log("No food items found for this donor.");
        setRequests([]);
        setLoading(false);
      });
  }, []);

  // Update request status (ACCEPT / REJECT / DELIVERED)
  const handleUpdateStatus = (id, status) => {
    axios
      .put(
        `${import.meta.env.VITE_BACKEND_URL}/food-requests/${id}/status`,
        `"${status}"`,
        { headers: { 'Content-Type': 'application/json' } }
      )
      .then(() => {
        setRequests(prev =>
          prev.map(r => (r.id === id ? { ...r, status } : r))
        );
      })
      .catch(() => alert("Status update failed"));
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center py-5">
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading your donation requests...</p>
      </div>
    );
  }

  return (
    <div className="container mt-5 mb-5">
      <h2 className="text-primary fw-bold mb-4">My Donation Requests</h2>

      {requests.length === 0 ? (
        <div className="text-center py-5 bg-light rounded-3">
          <p className="fs-3 text-muted">No requests yet</p>
          <p>Once someone requests your food, it will appear here!</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-success">
              <tr>
                <th>#</th>
                <th>Requester</th>
                <th>Food Item</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {requests.map((req, index) => (
                <tr key={req.id}>
                  <td>{index + 1}</td>

                  <td>
                    <strong>{req.requesterName}</strong>
                    <br />
                    <small className="text-muted">{req.requesterPhone}</small>
                  </td>

                  <td>{req.foodItem?.foodType || "N/A"}</td>

                  <td>
                    <span
                      className={`badge bg-${
                        req.status === "ACCEPTED"
                          ? "success"
                          : req.status === "REJECTED"
                          ? "danger"
                          : req.status === "COMPLETED"
                          ? "dark"
                          : "warning"
                      }`}
                    >
                      {req.status}
                    </span>
                  </td>

                  <td>
                    {req.status === "PENDING" && (
                      <>
                        <button
                          className="btn btn-sm btn-success me-2"
                          onClick={() => handleUpdateStatus(req.id, "ACCEPTED")}
                        >
                          Accept
                        </button>

                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleUpdateStatus(req.id, "REJECTED")}
                        >
                          Reject
                        </button>
                      </>
                    )}

                    {req.status === "ACCEPTED" && (
                      <button
                        className="btn btn-sm btn-dark"
                        onClick={() => handleUpdateStatus(req.id, "COMPLETED")}
                      >
                        Delivered
                      </button>
                    )}

                    {["REJECTED", "COMPLETED"].includes(req.status) && (
                      <span className="text-success small">Done</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}
    </div>
  );
};

export default DonorRequests;

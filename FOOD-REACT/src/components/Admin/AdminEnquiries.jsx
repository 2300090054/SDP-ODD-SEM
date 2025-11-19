// src/components/Admin/AdminEnquiries.jsx
import React, { useEffect, useState } from "react";

/**
 * AdminEnquiries
 * - Attempts to fetch real enquiries from backend at /api/enquiries (or /admin/enquiries).
 * - If the backend endpoint is not present or returns 404, shows a mock/local enquiries list
 *   so admin can still interact with a simple enquiries UI (mark resolved, reply note).
 *
 * Adjust fetch URL to match your backend if you actually have an enquiries endpoint.
 */

const AdminEnquiries = () => {
  const BACKEND = import.meta.env.VITE_BACKEND_URL || "http://localhost:8080/api";
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState("backend"); // backend | mock
  const [error, setError] = useState(null);

  useEffect(() => {
    const tryFetch = async () => {
      setLoading(true);
      setError(null);
      try {
        // try likely endpoints in order
        const endpoints = [`${BACKEND}/enquiries`, `${BACKEND}/admin/enquiries`];
        let got = null;
        for (const ep of endpoints) {
          try {
            const res = await fetch(ep);
            if (res.ok) {
              const data = await res.json();
              got = data;
              break;
            } else {
              // continue trying other candidate endpoints
            }
          } catch (err) {
            // ignore and try next
          }
        }

        if (!got) {
          // backend doesn't provide enquiries -> fallback to mock
          setSource("mock");
          setEnquiries([
            { id: 1, name: "Ravi", email: "ravi@example.com", message: "How do I donate?", resolved: false },
            { id: 2, name: "Sita", email: "sita@example.com", message: "My request was not approved", resolved: false }
          ]);
        } else {
          setSource("backend");
          // normalize to array
          setEnquiries(Array.isArray(got) ? got : [got]);
        }
      } catch (err) {
        console.error("Enquiries load failed:", err);
        setError("Failed to load enquiries; using local mock.");
        setSource("mock");
        setEnquiries([
          { id: 1, name: "Ravi", email: "ravi@example.com", message: "How do I donate?", resolved: false },
          { id: 2, name: "Sita", email: "sita@example.com", message: "My request was not approved", resolved: false }
        ]);
      } finally {
        setLoading(false);
      }
    };
    tryFetch();
  }, [BACKEND]);

  const toggleResolved = (id) => {
    setEnquiries(prev => prev.map(q => q.id === id ? { ...q, resolved: !q.resolved } : q));
  };

  const deleteEnquiry = (id) => {
    setEnquiries(prev => prev.filter(q => q.id !== id));
  };

  return (
    <div className="container my-5">
      <h2 className="text-primary mb-3">Admin Enquiries</h2>

      {loading && (
        <div className="text-center py-4">
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      )}

      {!loading && (
        <>
          <div className="mb-3">
            <small className="text-muted">Data source: <strong>{source}</strong></small>
            {error && <div className="alert alert-warning mt-2">{error}</div>}
          </div>

          {enquiries.length === 0 ? (
            <div className="alert alert-info">No enquiries found.</div>
          ) : (
            <div className="list-group">
              {enquiries.map(q => (
                <div key={q.id} className={`list-group-item d-flex gap-3 align-items-start ${q.resolved ? "list-group-item-light" : ""}`}>
                  <div className="flex-grow-1">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <h6 className="mb-1">{q.name || q.requesterName || "Anonymous"}</h6>
                        <small className="text-muted">{q.email || q.requesterEmail || "—"}</small>
                      </div>
                      <div>
                        <span className={`badge ${q.resolved ? "bg-success" : "bg-warning"}`}>
                          {q.resolved ? "Resolved" : "Open"}
                        </span>
                      </div>
                    </div>

                    <p className="mt-2 mb-1">{q.message || q.msg || q.requesterAddress || "No message"}</p>

                    <div className="mt-2 d-flex gap-2">
                      <button className="btn btn-sm btn-outline-primary" onClick={() => toggleResolved(q.id)}>
                        {q.resolved ? "Re-open" : "Mark Resolved"}
                      </button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => deleteEnquiry(q.id)}>
                        Delete
                      </button>
                      <a className="btn btn-sm btn-outline-secondary" href={`mailto:${q.email || ""}`}>
                        Reply
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AdminEnquiries;

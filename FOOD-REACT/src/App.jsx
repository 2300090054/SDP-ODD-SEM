// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Toaster } from 'react-hot-toast';

// ---------------------- USER COMPONENTS ----------------------
import UserHome from "./components/User/UserHome";
import AboutUs from "./components/User/AboutUs";
import ContactUs from "./components/User/ContactUS";
import AvailableFood from "./components/User/AvailableFood";
import RequestFood from "./components/User/RequestFood";
import MyRequests from "./components/User/MyRequests";

// ---------------------- AUTH COMPONENTS ----------------------
import Login from "./components/Common/Login";
import RegisterDonor from "./components/Common/RegisterDonor";
import UpdateProfile from "./components/Common/UpdateProfile";
import ChangePassword from "./components/Common/ChangePassword";

// ---------------------- ADMIN COMPONENTS ----------------------
import AdminDashboard from "./components/Admin/AdminDashboard";
import ListedFood from "./components/Admin/ListedFood";
import ManageStates from "./components/Admin/ManageStates";
import ManageCities from "./components/Admin/ManageCities";
import RegFoodDonors from "./components/Admin/RegFoodDonors";
import FoodRequests from "./components/Admin/FoodRequests";
import Reports from "./components/Admin/Reports";

// ---------------------- DONOR COMPONENTS ----------------------
import DonorDashboard from "./components/Donor/DonorDashboard";
import DonorRequests from "./components/Donor/DonorRequests"; // you have this component
import ListFoodDetail from "./components/Donor/ListFoodDetail";
import MyListedFood from "./components/Donor/MyListedFood";
import DonorProfile from "./components/Donor/DonorProfile";

// ---------------------- PLACEHOLDER COMPONENTS (safe fallbacks) ----------------------
// These are lightweight placeholders so routes exist even if you haven't implemented files yet.
// Replace these with actual components when ready.
const AdminSearchListedFood = () => (
  <div className="container my-5">
    <h2 className="text-primary">Search Listed Food (Admin)</h2>
    <p className="text-muted">Placeholder page — replace <code>AdminSearchListedFood</code> with your real component.</p>
    <div className="alert alert-info">
      You can navigate to <Link to="/admin/listed-food">Listed Food</Link> or use the admin dashboard.
    </div>
  </div>
);

const AdminEnquiries = () => (
  <div className="container my-5">
    <h2 className="text-primary">Admin Enquiries</h2>
    <p className="text-muted">Placeholder page — replace <code>AdminEnquiries</code> with your real component that lists enquiries/messages.</p>
  </div>
);

// ===============================================================
//                        NAVBAR
// ===============================================================
const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [role, setRole] = useState(localStorage.getItem("userRole") || "");

  useEffect(() => {
    setRole(localStorage.getItem("userRole") || "");
  }, [location]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  // ------------ PUBLIC NAVBAR ------------
  if (!role) {
    return (
      <nav className="navbar navbar-expand-lg navbar-dark bg-success">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">Food Waste Management</Link>
          <div className="navbar-nav ms-auto">
            <Link className="nav-link" to="/">Home</Link>
            <Link className="nav-link" to="/food-available">Available Food</Link>
            <Link className="nav-link" to="/about">About</Link>
            <Link className="nav-link" to="/contact">Contact</Link>
            <Link className="nav-link" to="/login">Login</Link>
            <Link className="nav-link" to="/register-donor">Register as Donor</Link>
            <Link className="nav-link" to="/my-requests">My Requests</Link>
          </div>
        </div>
      </nav>
    );
  }

  // ------------ ADMIN NAVBAR ------------
  if (role === "ADMIN") {
    return (
      <nav className="navbar navbar-expand-lg navbar-dark bg-danger">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/admin/dashboard">ADMIN PANEL</Link>
          <div className="navbar-nav ms-auto">
            <Link className="nav-link" to="/admin/dashboard">Dashboard</Link>
            <Link className="nav-link" to="/admin/states">States</Link>
            <Link className="nav-link" to="/admin/cities">Cities</Link>
            <Link className="nav-link" to="/admin/reg-donors">Donors</Link>
            <Link className="nav-link" to="/admin/listed-food">Listed Food</Link>
            <Link className="nav-link" to="/admin/search-listed-food">Search Listed Food</Link>
            <Link className="nav-link" to="/admin/food-requests">Food Requests</Link>
            <Link className="nav-link" to="/admin/enquiries">Enquiries</Link>
            <Link className="nav-link" to="/admin/reports">Reports</Link>
            <button className="btn btn-outline-light ms-3" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </nav>
    );
  }

  // ------------ DONOR NAVBAR ------------
  if (role === "DONOR") {
    return (
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/donor/dashboard">DONOR PANEL</Link>
          <div className="navbar-nav ms-auto">
            <Link className="nav-link" to="/donor/dashboard">Dashboard</Link>
            <Link className="nav-link" to="/donor/list-food">List Food</Link>
            <Link className="nav-link" to="/donor/my-listed-food">My Listed Food</Link>
            <Link className="nav-link" to="/food-available">Available Food</Link>
            <Link className="nav-link" to="/donor/profile">My Profile</Link>
            <Link className="nav-link" to="/donor/requests">Requests</Link>
            <Link className="nav-link" to="/my-requests">My Requests</Link>
            <button className="btn btn-outline-light ms-3" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </nav>
    );
  }

  return null;
};

// ===============================================================
//                        MAIN APP
// ===============================================================
function App() {
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("userRole");
    const path = window.location.pathname;

    if (role === "ADMIN" && !path.startsWith("/admin")) {
      navigate("/admin/dashboard");
    } else if (role === "DONOR" && !path.startsWith("/donor") && path !== "/food-available" && path !== "/my-requests") {
      navigate("/donor/dashboard");
    }
  }, [navigate]);

  return (
    <>
      <Navbar />
      <Toaster position="top-right" />

      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<UserHome />} />
        <Route path="/food-available" element={<AvailableFood />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register-donor" element={<RegisterDonor />} />
        <Route path="/request-food/:id" element={<RequestFood />} />
        <Route path="/my-requests" element={<MyRequests />} />

        {/* ADMIN ROUTES */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/states" element={<ManageStates />} />
        <Route path="/admin/cities" element={<ManageCities />} />
        <Route path="/admin/reg-donors" element={<RegFoodDonors />} />
        <Route path="/admin/listed-food" element={<ListedFood />} />
        <Route path="/admin/search-listed-food" element={<AdminSearchListedFood />} />
        <Route path="/admin/food-requests" element={<FoodRequests />} />
        <Route path="/admin/enquiries" element={<AdminEnquiries />} />
        <Route path="/admin/reports" element={<Reports />} />

        {/* DONOR ROUTES */}
        <Route path="/donor/dashboard" element={<DonorDashboard />} />
        <Route path="/donor/list-food" element={<ListFoodDetail />} />
        <Route path="/donor/my-listed-food" element={<MyListedFood />} />
        <Route path="/donor/profile" element={<DonorProfile />} />
        <Route path="/donor/requests" element={<DonorRequests />} />

        {/* COMMON ROUTES */}
        <Route path="/update-profile/:id" element={<UpdateProfile />} />
        <Route path="/change-password" element={<ChangePassword />} />

        {/* fallback: you can add a NotFound route here if you want */}
      </Routes>
    </>
  );
}

// ===============================================================
//                        EXPORT
// ===============================================================
export default function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}

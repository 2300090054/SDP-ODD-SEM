import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const RegisterDonor = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '', address: '', city: { id: '' } });
  const [cities, setCities] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();


  useEffect(() => {
    axios.get(`${import.meta.env.VITE_BACKEND_URL}/cities`)
      .then(res => setCities(res.data));
  }, []);


  const filteredCities = cities.filter(city =>
    city.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    city.state.name.toLowerCase().includes(searchTerm.toLowerCase())
  );


  const handleCitySelect = (city) => {
    setFormData({ ...formData, city: { id: city.id } });
    setSearchTerm(city.name + ', ' + city.state.name);
    setShowDropdown(false);
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.city.id) {
      alert('Please select a city');
      return;
    }
    try {
      const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/users/register-donor`, formData);
      localStorage.setItem('userId', response.data.id);
      alert('Registration successful!');
      navigate('/donor/dashboard');
    } catch (error) {
      alert('Registration failed: ' + error.response?.data);
    }
  };


  return (
    <div className="container mt-5">
      <h2>Register as Donor</h2>
      <form onSubmit={handleSubmit} className="p-4 border rounded bg-light" style={{ maxWidth: '600px', margin: 'auto' }}>
        <div className="mb-3">
          <label>Name</label>
          <input type="text" className="form-control" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
        </div>
        <div className="mb-3">
          <label>Email</label>
          <input type="email" className="form-control" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
        </div>
        <div className="mb-3">
          <label>Password</label>
          <input type="password" className="form-control" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} required />
        </div>
        <div className="mb-3">
          <label>Phone</label>
          <input type="tel" className="form-control" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
        </div>
        <div className="mb-3">
          <label>Address</label>
          <textarea className="form-control" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} required />
        </div>
        {/* Searchable City Dropdown */}
        <div className="mb-3">
          <label>City (Search & Select)</label>
          <div className="position-relative">
            <input 
              type="text" 
              className="form-control" 
              value={searchTerm} 
              onChange={(e) => { setSearchTerm(e.target.value); setShowDropdown(true); }} 
              placeholder="Search city or state..." 
              onFocus={() => setShowDropdown(true)}
              required 
            />
            {showDropdown && searchTerm && filteredCities.length > 0 && (
              <ul className="list-group position-absolute w-100" style={{ zIndex: 1000, maxHeight: '200px', overflowY: 'auto' }}>
                {filteredCities.slice(0, 10).map(city => (
                  <li key={city.id} className="list-group-item list-group-item-action" onClick={() => handleCitySelect(city)}>
                    {city.name}, {city.state.name}
                  </li>
                ))}
              </ul>
            )}
            {showDropdown && searchTerm && filteredCities.length === 0 && (
              <div className="position-absolute w-100">
                <small className="text-muted p-2">No cities found</small>
              </div>
            )}
          </div>
        </div>
        <button type="submit" className="btn btn-success w-100">Register</button>
      </form>
    </div>
  );
};


export default RegisterDonor; 
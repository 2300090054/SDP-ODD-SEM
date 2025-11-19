import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const RegisterDonor = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    city: { id: '' },
  });
  const [cities, setCities] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();
  const containerRef = useRef(null);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_BACKEND_URL}/cities`)
      .then(res => setCities(res.data));

    // Close dropdown when clicking outside
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredCities = cities.filter(city =>
    city.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    city.state.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCitySelect = (city) => {
    setFormData({ ...formData, city: { id: city.id } });
    setSearchTerm(`${city.name}, ${city.state.name}`);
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
      alert('Registration failed: ' + (error.response?.data || error.message));
    }
  };

  const styles = {
    container: {
      maxWidth: '600px',
      margin: '50px auto',
      padding: '32px',
      backgroundColor: '#f9fafb',
      borderRadius: '14px',
      boxShadow: '0 6px 24px rgba(52, 105, 154, 0.1)',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      color: '#2e2e2e',
    },
    header: {
      fontSize: '2rem',
      fontWeight: '700',
      textAlign: 'center',
      marginBottom: '32px',
      color: '#34699a',
    },
    formGroup: {
      marginBottom: '22px',
      position: 'relative',
    },
    label: {
      display: 'block',
      marginBottom: '8px',
      fontWeight: '600',
      fontSize: '1rem',
      color: '#333',
    },
    input: {
      width: '100%',
      padding: '12px 16px',
      fontSize: '1rem',
      borderRadius: '10px',
      border: '1.8px solid #ced4da',
      outline: 'none',
      boxSizing: 'border-box',
      transition: 'border-color 0.3s',
    },
    inputFocus: {
      borderColor: '#34699a',
      boxShadow: '0 0 8px rgba(52,105,154,0.5)',
    },
    textarea: {
      width: '100%',
      padding: '12px 16px',
      fontSize: '1rem',
      borderRadius: '10px',
      border: '1.8px solid #ced4da',
      outline: 'none',
      resize: 'vertical',
      minHeight: '80px',
      boxSizing: 'border-box',
      transition: 'border-color 0.3s',
    },
    dropdown: {
      position: 'absolute',
      top: '100%',
      left: 0,
      right: 0,
      backgroundColor: 'white',
      border: '1.8px solid #ced4da',
      borderTop: 'none',
      borderRadius: '0 0 10px 10px',
      maxHeight: '200px',
      overflowY: 'auto',
      zIndex: 1000,
      boxShadow: '0 6px 16px rgba(52,105,154,0.15)',
    },
    dropdownItem: {
      padding: '10px 16px',
      cursor: 'pointer',
      fontSize: '1rem',
      color: '#2e2e2e',
      transition: 'background-color 0.2s',
    },
    dropdownItemHover: {
      backgroundColor: '#e7f0fe',
    },
    noCities: {
      padding: '10px 16px',
      fontSize: '0.9rem',
      color: '#999',
    },
    button: {
      width: '100%',
      padding: '14px',
      fontSize: '1.2rem',
      fontWeight: '700',
      color: 'white',
      backgroundColor: '#34699a',
      border: 'none',
      borderRadius: '12px',
      cursor: 'pointer',
      boxShadow: '0 8px 20px rgba(52,105,154,0.3)',
      transition: 'background-color 0.3s ease',
      marginTop: '12px',
    },
    buttonHover: {
      backgroundColor: '#265384',
    },
  };

  const [hoveredButton, setHoveredButton] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div style={styles.container} ref={containerRef}>
      <h2 style={styles.header}>Register as Donor</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div style={styles.formGroup}>
          <label htmlFor="name" style={styles.label}>Name</label>
          <input
            id="name"
            type="text"
            required
            style={styles.input}
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            onFocus={e => e.target.style.borderColor = '#34699a'}
            onBlur={e => e.target.style.borderColor = '#ced4da'}
          />
        </div>

        <div style={styles.formGroup}>
          <label htmlFor="email" style={styles.label}>Email</label>
          <input
            id="email"
            type="email"
            required
            style={styles.input}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            onFocus={e => e.target.style.borderColor = '#34699a'}
            onBlur={e => e.target.style.borderColor = '#ced4da'}
          />
        </div>

        <div style={styles.formGroup}>
          <label htmlFor="password" style={styles.label}>Password</label>
          <input
            id="password"
            type="password"
            required
            style={styles.input}
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            onFocus={e => e.target.style.borderColor = '#34699a'}
            onBlur={e => e.target.style.borderColor = '#ced4da'}
          />
        </div>

        <div style={styles.formGroup}>
          <label htmlFor="phone" style={styles.label}>Phone</label>
          <input
            id="phone"
            type="tel"
            required
            style={styles.input}
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            onFocus={e => e.target.style.borderColor = '#34699a'}
            onBlur={e => e.target.style.borderColor = '#ced4da'}
          />
        </div>

        <div style={styles.formGroup}>
          <label htmlFor="address" style={styles.label}>Address</label>
          <textarea
            id="address"
            required
            style={styles.textarea}
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            onFocus={e => e.target.style.borderColor = '#34699a'}
            onBlur={e => e.target.style.borderColor = '#ced4da'}
          />
        </div>

        <div style={styles.formGroup}>
          <label htmlFor="city" style={styles.label}>City (Search & Select)</label>
          <input
            id="city"
            type="text"
            style={styles.input}
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setShowDropdown(true); }}
            onFocus={() => setShowDropdown(true)}
            autoComplete="off"
            placeholder="Search city or state..."
            required
          />
          {showDropdown && searchTerm && (
            filteredCities.length > 0 ? (
              <ul style={styles.dropdown}>
                {filteredCities.slice(0, 10).map((city, i) => (
                  <li
                    key={city.id}
                    style={hoveredIndex === i ? { ...styles.dropdownItem, ...styles.dropdownItemHover } : styles.dropdownItem}
                    onClick={() => handleCitySelect(city)}
                    onMouseEnter={() => setHoveredIndex(i)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    {city.name}, {city.state.name}
                  </li>
                ))}
              </ul>
            ) : (
              <div style={styles.noCities}>No cities found</div>
            )
          )}
        </div>

        <button
          type="submit"
          style={hoveredButton ? { ...styles.button, ...styles.buttonHover } : styles.button}
          onMouseEnter={() => setHoveredButton(true)}
          onMouseLeave={() => setHoveredButton(false)}
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default RegisterDonor;

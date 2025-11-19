import React, { useState } from 'react';
import axios from 'axios';

const SearchListedFood = () => {
  const [requestNumber, setRequestNumber] = useState('');
  const [results, setResults] = useState([]);

  const handleSearch = (e) => {
    e.preventDefault();
    axios.get(`${import.meta.env.VITE_BACKEND_URL}/admin/search-food-request?requestNumber=${requestNumber}`)
      .then(res => setResults(res.data));
  };

  return (
    <div className="container mt-5">
      <h2>Search Listed Food</h2>
      <form onSubmit={handleSearch} className="mb-4">
        <div className="input-group">
          <input type="number" className="form-control" value={requestNumber} onChange={(e) => setRequestNumber(e.target.value)} required />
          <button type="submit" className="btn btn-primary">Search</button>
        </div>
      </form>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Requester Name</th>
            <th>Food Item</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {results.map(result => (
            <tr key={result.id}>
              <td>{result.id}</td>
              <td>{result.requesterName}</td>
              <td>{result.foodItem.description}</td>
              <td>{result.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SearchListedFood;
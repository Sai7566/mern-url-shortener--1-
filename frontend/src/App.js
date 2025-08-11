import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

const App = () => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setShortUrl('');

    // Only allow URLs starting with https://
    if (!originalUrl.startsWith('https://')) {
      setError('Please enter a URL starting with "https://"');
      return; // stop submission
    }

    try {
      const response = await axios.post('http://localhost:5000/api/shorten', { originalUrl });
      setShortUrl(`http://localhost:5000/${response.data.shortCode}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong');
    }
  };

  return (
    <div className="app-container">
      <div className="card">
        <h1 className="title">URL Shortener</h1>
        <form onSubmit={handleSubmit} className="form">
          <input
            type="url"
            placeholder="Enter long URL"
            value={originalUrl}
            onChange={(e) => setOriginalUrl(e.target.value)}
            className="input-url"
            required
          />
          <button type="submit" className="button-shorten">
            Shorten
          </button>
        </form>

        {error && <p className="error-message">{error}</p>}
        {shortUrl && (
          <p className="short-url">
            Shortened URL:{' '}
            <a href={shortUrl} target="_blank" rel="noopener noreferrer">
              {shortUrl}
            </a>
          </p>
        )}
      </div>
    </div>
  );
};

export default App;

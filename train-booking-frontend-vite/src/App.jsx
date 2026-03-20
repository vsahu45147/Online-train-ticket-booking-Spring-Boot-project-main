
import React, { useState } from 'react';
import { Train, Calendar, MapPin, Search } from 'lucide-react';
import './index.css';

function App() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');

  const swapStations = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-brand">
          <Train size={28} className="brand-icon" />
          <span>RailJet</span>
        </div>
        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">My Bookings</a>
          <a href="#">Offers</a>
          <button className="login-btn">Log In</button>
        </div>
      </nav>

      <main className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Experience the Journey. <br /> Book your next train.</h1>
          <p className="hero-subtitle">Fast, secure and easy online train ticket booking across the country.</p>
          
          <div className="booking-card">
            <div className="form-group row">
              <div className="input-wrapper">
                <MapPin className="input-icon" size={20} />
                <input 
                  type="text" 
                  placeholder="From Station" 
                  value={from} 
                  onChange={(e) => setFrom(e.target.value)} 
                />
              </div>
              <div className="swap-icon" onClick={swapStations}>⇌</div>
              <div className="input-wrapper">
                <MapPin className="input-icon" size={20} />
                <input 
                  type="text" 
                  placeholder="To Station" 
                  value={to} 
                  onChange={(e) => setTo(e.target.value)} 
                />
              </div>
              <div className="input-wrapper date-wrapper">
                <Calendar className="input-icon" size={20} />
                <input 
                  type="date" 
                  value={date} 
                  onChange={(e) => setDate(e.target.value)} 
                />
              </div>
              <button className="search-btn">
                <Search size={20} />
                <span>Search Trains</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>&copy; 2026 RailJet Booking. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;

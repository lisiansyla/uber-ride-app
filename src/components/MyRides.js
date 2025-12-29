import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const MyRides = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const pastRides = [
    { id: 1, date: '2023-12-20', from: 'Home', to: 'Airport', driver: 'John D.', rating: 5 },
    { id: 2, date: '2023-12-18', from: 'Office', to: 'Mall', driver: 'Sarah M.', rating: 4 },
    { id: 3, date: '2023-12-15', from: 'Hotel', to: 'Restaurant', driver: 'Mike R.', rating: 5 },
    { id: 4, date: '2023-12-10', from: 'Airport', to: 'Downtown', driver: 'Lisa K.', rating: 4 },
  ];

  return (
    <div className="page-content">
      <button onClick={() => setDrawerOpen(true)} style={{ position: 'absolute', top: '10px', left: '10px', background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', zIndex: 10, color: 'black' }}>☰</button>
      {drawerOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', justifyContent: 'flex-start' }}>
          <div style={{ width: window.innerWidth < 768 ? '80%' : '250px', backgroundColor: 'white', padding: '20px', boxShadow: '2px 0 5px rgba(0,0,0,0.3)', height: '100%', overflowY: 'auto' }}>
            <button onClick={() => setDrawerOpen(false)} style={{ float: 'right', background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer' }}>✕</button>
            <h3 style={{ marginTop: '20px', color: '#2c3e50' }}>Menu</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '10px' }}>
                <Link to="/" onClick={() => setDrawerOpen(false)} style={{ textDecoration: 'none', color: '#ff6b6b', fontWeight: 'bold', fontSize: '16px' }}>Home</Link>
              </li>
            </ul>
          </div>
        </div>
      )}
      <h2 style={{ marginTop: '50px' }}>🚗 My Rides</h2>
      <ul>
        {pastRides.map(ride => (
          <li key={ride.id}>
            <strong>{ride.date}</strong><br />
            📍 From: {ride.from} → To: {ride.to}<br />
            👨‍🚗 Driver: {ride.driver}<br />
            ⭐ Rating: {ride.rating}/5
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MyRides;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppointments } from '../AppointmentsContext';

const MyAppointments = () => {
  const { appointments, cancelAppointment } = useAppointments();
  const [drawerOpen, setDrawerOpen] = useState(false);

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
      <h2 style={{ fontFamily: 'Georgia, serif', color: '#2c3e50', textAlign: 'center', marginBottom: '20px', marginTop: '50px', fontSize: window.innerWidth < 768 ? '24px' : '28px' }}>📅 <span style={{ color: '#ff6b6b' }}>My Appointments</span></h2>

      {appointments.length === 0 ? (
        <p className="my-appointments-p" style={{ textAlign: 'center', color: '#34495e', fontSize: '18px' }}>No appointments booked yet.</p>
      ) : (
        <ul className="my-appointments-ul" style={{ listStyle: 'none', padding: 0, maxWidth: '600px', margin: '0 auto' }}>
          {appointments.map(appointment => (
            <li key={appointment.id} className="my-appointments-li" style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: '#f9f9f9', fontSize: '16px' }}>
              <strong className="my-appointments-strong" style={{ color: '#2c3e50', fontSize: '18px' }}>{appointment.name}</strong><br />
              📅 {appointment.date} at {appointment.time}<br />
              📍 From: {appointment.pickup} → To: {appointment.destination}<br />
              📞 {appointment.phone} | ✉️ {appointment.email}<br />
              <button className="my-appointments-button" onClick={() => cancelAppointment(appointment.id)} style={{ marginTop: '10px', padding: '5px 10px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer', fontSize: '16px' }}>
                Cancel Ride
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MyAppointments;

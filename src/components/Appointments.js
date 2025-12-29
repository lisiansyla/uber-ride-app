import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppointments } from '../AppointmentsContext';

const Appointments = () => {
  const { addAppointment } = useAppointments();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    pickup: '',
    destination: '',
    date: '',
    time: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newAppointment = {
      id: Date.now(),
      name: `${formData.firstName} ${formData.lastName}`,
      date: formData.date,
      time: formData.time,
      destination: formData.destination,
      phone: formData.phone,
      email: formData.email,
      pickup: formData.pickup
    };
    addAppointment(newAppointment);
    setFormData({
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
      pickup: '',
      destination: '',
      date: '',
      time: ''
    });
  };

  return (
    <div className="page-content">
      <h2 className="my-appointments-h2" style={{ fontFamily: 'Georgia, serif', color: '#2c3e50', textAlign: 'center', marginBottom: '20px', fontSize: '28px' }}>📅 <span style={{ color: '#ff6b6b' }}>Book Your Ride</span></h2>
      <form className="appointments-form" onSubmit={handleSubmit} style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: '#f9f9f9' }}>
        <div className="appointments-flex" style={{ display: 'flex', gap: '10px', marginBottom: '15px', flexDirection: 'row' }}>
          <input
            className="appointments-input"
            type="text"
            name="firstName"
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleChange}
            required
            style={{ flex: 1, padding: '10px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '16px' }}
          />
          <input
            className="appointments-input"
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleChange}
            required
            style={{ flex: 1, padding: '10px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '16px' }}
          />
        </div>
        <input
          className="appointments-input"
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
          style={{ width: '100%', padding: '10px', marginBottom: '15px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '16px' }}
        />
        <input
          className="appointments-input"
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={{ width: '100%', padding: '10px', marginBottom: '15px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '16px' }}
        />
        <input
          className="appointments-input"
          type="text"
          name="pickup"
          placeholder="Pickup Location"
          value={formData.pickup}
          onChange={handleChange}
          required
          style={{ width: '100%', padding: '10px', marginBottom: '15px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '16px' }}
        />
        <input
          className="appointments-input"
          type="text"
          name="destination"
          placeholder="Destination"
          value={formData.destination}
          onChange={handleChange}
          required
          style={{ width: '100%', padding: '10px', marginBottom: '15px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '16px' }}
        />
        <div className="appointments-flex" style={{ display: 'flex', gap: '10px', marginBottom: '15px', flexDirection: 'row' }}>
          <input
            className="appointments-input"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            style={{ flex: 1, padding: '10px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '16px' }}
          />
          <input
            className="appointments-input"
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
            style={{ flex: 1, padding: '10px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '16px' }}
          />
        </div>
        <button className="appointments-button" type="submit" style={{ width: '100%', padding: '12px', backgroundColor: '#ff6b6b', color: 'white', border: 'none', borderRadius: '4px', fontSize: '18px', cursor: 'pointer' }}>
          Book Ride
        </button>
      </form>
    </div>
  );
};

export default Appointments;

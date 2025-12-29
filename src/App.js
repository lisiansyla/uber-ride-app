import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import { AppointmentsProvider } from './AppointmentsContext';
import Home from './components/Home';
import HowToOrder from './components/HowToOrder';
import Appointments from './components/Appointments';
import MyRides from './components/MyRides';
import AboutUs from './components/AboutUs';
import MyAppointments from './components/MyAppointments';
import './App.css';

function App() {
  return (
    <AppointmentsProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/how-to-order" element={<HowToOrder />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/my-rides" element={<MyRides />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/my-appointments" element={<MyAppointments />} />
          </Routes>
          <nav className="bottom-nav">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/how-to-order" className="nav-link">How to Order</Link>
            <Link to="/appointments" className="nav-link">Appointments</Link>
            <Link to="/about-us" className="nav-link">About Us</Link>
          </nav>
        </div>
      </Router>
    </AppointmentsProvider>
  );
}

export default App;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const AboutUs = () => {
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
      <h2 className="my-appointments-h2" style={{ fontFamily: 'Times New Roman, serif', color: '#2c3e50', textAlign: 'center', marginBottom: '20px', marginTop: '50px' }}>ℹ️ <span style={{ color: '#ff6b6b' }}>About Us</span></h2>
      <p style={{ fontFamily: 'Arial, sans-serif', fontSize: '16px', lineHeight: '1.6', color: '#34495e', marginBottom: '20px' }}>
        🚗 We are a leading <span style={{ color: '#ff6b6b', fontWeight: 'bold' }}>ride-sharing company</span> committed to providing safe, reliable, and convenient transportation services.
        Our mission is to connect riders with drivers to make every journey enjoyable and stress-free.
      </p>
      <p style={{ fontFamily: 'Georgia, serif', fontSize: '16px', lineHeight: '1.6', color: '#34495e', marginBottom: '20px' }}>
        📈 Founded in <span style={{ color: '#ff6b6b', fontWeight: 'bold' }}>2009</span>, we have grown from a small startup to serve millions of customers worldwide, revolutionizing the way people travel.
        Our innovative platform has transformed urban mobility, making transportation accessible to everyone.
      </p>
      <p style={{ fontFamily: 'Arial, sans-serif', fontSize: '16px', lineHeight: '1.6', color: '#34495e', marginBottom: '20px' }}>
        🌟 Our <span style={{ color: '#ff6b6b', fontWeight: 'bold' }}>history</span> began with a simple idea: to create a better way for people to get around cities.
        Over the years, we've expanded our services, introduced new features, and partnered with communities to build a more connected world.
        From our early days in San Francisco to our global presence today, we've always prioritized safety, innovation, and customer satisfaction.
      </p>
      <p style={{ fontFamily: 'Georgia, serif', fontSize: '16px', lineHeight: '1.6', color: '#34495e', marginBottom: '20px' }}>
        🚀 Today, we continue to push boundaries with cutting-edge technology, including real-time tracking, cashless payments, and eco-friendly vehicle options.
        Our team of dedicated professionals works tirelessly to ensure that every ride is not just a journey, but an experience worth remembering.
      </p>
      <p style={{ fontFamily: 'Arial, sans-serif', fontSize: '16px', lineHeight: '1.6', color: '#34495e', marginBottom: '20px' }}>
        💡 At the heart of our company are our <span style={{ color: '#ff6b6b', fontWeight: 'bold' }}>core values</span>: safety first, customer-centric innovation, and community impact.
        We believe in creating opportunities for drivers, empowering riders with choice, and contributing positively to the cities we serve.
        Join us on this exciting journey as we shape the future of transportation together.
      </p>
      <p style={{ fontFamily: 'Georgia, serif', fontSize: '16px', lineHeight: '1.6', color: '#34495e', marginBottom: '20px' }}>
        📞 For more information about our services, partnerships, or career opportunities, feel free to reach out to us.
        We're always excited to connect with like-minded individuals and organizations who share our vision for a better tomorrow.
      </p>
      <div style={{ marginTop: '30px', textAlign: 'center' }}>
        <h3 style={{ fontFamily: 'Arial, sans-serif', color: '#2c3e50', marginBottom: '20px' }}>🏢 Our Office Location in Ferizaj, Kosovo</h3>
        <iframe src="https://maps.google.com/maps?q=Ferizaj,Kosovo&output=embed" width="100%" height="400" style={{border:0, borderRadius: '10px'}} allowfullscreen="" loading="lazy"></iframe>
      </div>
    </div>
  );
};

export default AboutUs;

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const Home = () => {
  const [progress, setProgress] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const autoplaySpeed = 3000;

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prevProgress) => {
        if (prevProgress >= 100) {
          return 0;
        }
        return prevProgress + (100 / (autoplaySpeed / 100));
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: autoplaySpeed,
    beforeChange: () => setProgress(0),
  };

  const images = [
    'https://images.unsplash.com/photo-1549924231-f129b911e442?w=800&h=400&fit=crop',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=400&fit=crop',
    'https://images.unsplash.com/photo-1549924231-f129b911e442?w=800&h=400&fit=crop',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=400&fit=crop',
    'https://images.unsplash.com/photo-1549924231-f129b911e442?w=800&h=400&fit=crop',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=400&fit=crop',
  ];

  return (
    <div className="page-content">
      <button onClick={() => setDrawerOpen(true)} style={{ position: 'absolute', top: '10px', left: '10px', background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', zIndex: 10, color: 'white' }}>☰</button>
      {drawerOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', justifyContent: 'flex-start' }}>
          <div className="drawer" style={{ width: '250px', backgroundColor: 'white', padding: '20px', boxShadow: '2px 0 5px rgba(0,0,0,0.3)', height: '100%', overflowY: 'auto' }}>
            <button onClick={() => setDrawerOpen(false)} style={{ float: 'right', background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer' }}>✕</button>
            <h3 style={{ marginTop: '20px', color: '#2c3e50' }}>Menu</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '10px' }}>
                <Link to="/my-appointments" onClick={() => setDrawerOpen(false)} style={{ textDecoration: 'none', color: '#ff6b6b', fontWeight: 'bold', fontSize: '16px' }}>My Appointments</Link>
              </li>
            </ul>
          </div>
        </div>
      )}
      <h1 className="home-h1" style={{ fontFamily: 'Impact, sans-serif', fontSize: '48px', color: '#ff6b6b', textAlign: 'center', marginBottom: '20px', textShadow: '2px 2px 4px rgba(0,0,0,0.3)', marginTop: '50px' }}>Welcome to <span style={{ color: '#2c3e50' }}>Lisi Rides</span></h1>
      <div style={{ position: 'relative', marginBottom: '20px' }}>
        <Slider {...settings}>
          {images.map((img, index) => (
            <div key={index}>
              <img className="home-slider" src={img} alt={`Slide ${index + 1}`} style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '10px' }} />
            </div>
          ))}
        </Slider>
        <div style={{
          position: 'absolute',
          bottom: '10px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '80%',
          height: '4px',
          backgroundColor: 'rgba(255, 255, 255, 0.3)',
          borderRadius: '2px',
          overflow: 'hidden',
          zIndex: 1
        }}>
          <div style={{
            height: '100%',
            backgroundColor: '#ff6b6b',
            width: `${progress}%`,
            transition: 'width 0.1s linear'
          }}></div>
        </div>
      </div>
      <p style={{ fontSize: window.innerWidth < 768 ? '16px' : '18px', marginTop: '20px', fontWeight: 'bold', fontFamily: 'Arial, sans-serif', color: '#333', backgroundColor: '#f0f0f0', padding: '10px', borderRadius: '5px', textAlign: 'center', margin: '20px auto', maxWidth: '600px' }}>Serving over <span style={{ color: '#ff6b6b', fontWeight: 'bold' }}>50,000</span> happy customers daily</p>
      <div className="home-stats" style={{ marginTop: '30px', textAlign: 'center', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px', maxWidth: '800px', margin: '30px auto 0' }}>
        <p className="home-stats" style={{ fontFamily: 'Georgia, serif', fontSize: '16px', color: '#34495e', marginBottom: '10px', backgroundColor: 'rgba(255,255,255,0.1)', padding: '10px', borderRadius: '8px' }}>🚗 <span style={{ color: '#ff6b6b', fontWeight: 'bold' }}>Fun Fact:</span> Our drivers have collectively driven over 1 million miles!</p>
        <p className="home-stats" style={{ fontFamily: 'Arial, sans-serif', fontSize: '16px', color: '#34495e', marginBottom: '10px', backgroundColor: 'rgba(255,255,255,0.1)', padding: '10px', borderRadius: '8px' }}>🌟 <span style={{ color: '#ff6b6b', fontWeight: 'bold' }}>Did you know?</span> We offer rides in over 500 cities worldwide.</p>
        <p className="home-stats" style={{ fontFamily: 'Times New Roman, serif', fontSize: '16px', color: '#34495e', marginBottom: '10px', backgroundColor: 'rgba(255,255,255,0.1)', padding: '10px', borderRadius: '8px' }}>⏱️ <span style={{ color: '#ff6b6b', fontWeight: 'bold' }}>Quick Stat:</span> Average ride time is just 15 minutes in urban areas.</p>
        <p className="home-stats" style={{ fontFamily: 'Georgia, serif', fontSize: '16px', color: '#34495e', marginBottom: '10px', backgroundColor: 'rgba(255,255,255,0.1)', padding: '10px', borderRadius: '8px' }}>💚 <span style={{ color: '#ff6b6b', fontWeight: 'bold' }}>Eco-Friendly:</span> 30% of our fleet consists of electric vehicles.</p>
        <p className="home-stats" style={{ fontFamily: 'Arial, sans-serif', fontSize: '16px', color: '#34495e', marginBottom: '10px', backgroundColor: 'rgba(255,255,255,0.1)', padding: '10px', borderRadius: '8px', gridColumn: 'span 2' }}>🎉 <span style={{ color: '#ff6b6b', fontWeight: 'bold' }}>Celebration:</span> We've celebrated over 10 million successful rides!</p>
      </div>
    </div>
  );
};

export default Home;

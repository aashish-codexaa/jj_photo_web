import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const NotFound = () => {
  return (
    <div style={notFoundContainerStyle}>
      <motion.div
        style={notFoundContentStyle}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 style={errorCodeStyle}>404</h1>
        <h2 style={errorTitleStyle}>Page Not Found</h2>
        <p style={errorMessageStyle}>
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/" style={homeButtonStyle}>
          Back to Home
        </Link>
      </motion.div>
    </div>
  );
};

const notFoundContainerStyle = {
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'linear-gradient(135deg, #1a1a1a 0%, #2c2c2c 100%)',
  padding: '20px',
};

const notFoundContentStyle = {
  textAlign: 'center',
  color: 'white',
};

const errorCodeStyle = {
  fontSize: '10rem',
  fontFamily: 'Playfair Display, serif',
  fontWeight: '700',
  marginBottom: '20px',
  color: 'var(--accent-color)',
  lineHeight: '1',
};

const errorTitleStyle = {
  fontSize: '2.5rem',
  fontFamily: 'Playfair Display, serif',
  marginBottom: '20px',
};

const errorMessageStyle = {
  fontSize: '1.2rem',
  marginBottom: '40px',
  color: 'rgba(255, 255, 255, 0.8)',
  maxWidth: '500px',
  margin: '0 auto 40px',
};

const homeButtonStyle = {
  display: 'inline-block',
  padding: '15px 50px',
  backgroundColor: 'var(--accent-color)',
  color: 'var(--primary-color)',
  borderRadius: '50px',
  fontSize: '1rem',
  fontWeight: '600',
  textTransform: 'uppercase',
  letterSpacing: '1.5px',
  textDecoration: 'none',
  transition: 'all 0.3s ease',
};

export default NotFound;


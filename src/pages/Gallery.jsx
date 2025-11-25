import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import GalleryGrid from '../components/GalleryGrid';
import VideoGrid from '../components/VideoGrid';
import '../styles/gallery-page.css';

const Gallery = () => {
  return (
    <div className="gallery-page">
      {/* Enhanced Hero Section */}
      <section className="gallery-page-hero">
        <div className="gallery-hero-bg"></div>
        <div className="gallery-hero-overlay"></div>
        <div className="gallery-hero-particles"></div>
        
        <div className="container">
          <motion.div
            className="gallery-hero-content"
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
          >
            <motion.div 
              className="gallery-hero-badge"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              📸 Portfolio
            </motion.div>
            
            <motion.h1 
              className="gallery-hero-title"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Our Gallery
            </motion.h1>
            
            <motion.div 
              className="gallery-hero-divider"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            ></motion.div>
            
            <motion.p 
              className="gallery-hero-subtitle"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              Explore our collection of beautiful moments from weddings, pre-wedding shoots, and baby sessions
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Photo Albums Section */}
      <section className="gallery-albums-section section-padding">
        <div className="gallery-albums-bg"></div>
        <div className="container gallery-container">
          <GalleryGrid showFilters={true} itemCount={15} />
        </div>
      </section>

      {/* Video Albums Section */}
      <section className="gallery-videos-section section-padding">
        <div className="container">
          {/* Video Section Header */}
          <motion.div
            className="video-section-header"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="video-badge"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              🎬 Our Films
            </motion.div>
            
            <h2 className="video-section-title">Watch Our Work in Motion</h2>
            
            <motion.div
              className="video-divider"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            ></motion.div>
            
            <p className="video-section-subtitle">
              Experience the magic of our cinematography through these beautiful films
            </p>
          </motion.div>

          <VideoGrid showFilters={false} itemCount={15} />
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="gallery-cta-section">
        <div className="gallery-cta-bg"></div>
        <div className="container">
          <motion.div
            className="gallery-cta-content"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="cta-icon-wrapper"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1, rotate: 360 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <span className="cta-icon">💝</span>
            </motion.div>
            
            <h2 className="gallery-cta-title">Ready to Create Your Own Story?</h2>
            <p className="gallery-cta-text">
              Let's work together to capture your special moments with creativity, passion, and artistic vision.
              Your perfect memories are just a click away!
            </p>
            
            <div className="cta-buttons">
              <Link to="/contact" className="gallery-cta-btn primary">
                <span>Book Your Session</span>
                <span className="btn-icon">→</span>
              </Link>
              <a href="tel:+1234567890" className="gallery-cta-btn secondary">
                <span>📞 Call Us Now</span>
              </a>
            </div>
            
            <div className="cta-features">
              <div className="cta-feature">
                <span className="feature-icon">✓</span>
                <span>Professional Quality</span>
              </div>
              <div className="cta-feature">
                <span className="feature-icon">✓</span>
                <span>Quick Delivery</span>
              </div>
              <div className="cta-feature">
                <span className="feature-icon">✓</span>
                <span>Affordable Packages</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;


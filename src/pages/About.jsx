import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import '../styles/about-page.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Enhanced Hero Section */}
      <section className="about-page-hero">
        <div className="about-hero-bg"></div>
        <div className="about-hero-overlay"></div>
        
        <div className="container">
          <motion.div
            className="about-hero-content"
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.div 
              className="about-hero-badge"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              ✨ Meet Our Team
            </motion.div>
            
            <motion.h1 
              className="about-hero-title"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              About Lv Clicks
            </motion.h1>
            
            <motion.p 
              className="about-hero-subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Passionate Photographers • Creative Storytellers • Memory Makers
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Main About Content */}
      <section className="about-main-section section-padding">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <motion.div
                className="about-main-image"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80" 
                  alt="Photographer at work"
                  loading="lazy"
                />
                <div className="image-overlay-badge">
                  <span>10+ Years</span>
                  <p>Experience</p>
                </div>
              </motion.div>
            </div>

            <div className="col-lg-6">
              <motion.div
                className="about-main-content"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="section-title">Capturing Life's Most Precious Moments</h2>
                <p className="about-main-text">
                  Welcome to Lv Clicks, where we specialize in preserving the most beautiful chapters of your life—weddings, love stories, and the precious early days of your little ones.
                </p>
                <p className="about-main-text">
                  With over a decade of experience in wedding, pre-wedding, and baby photography, we bring artistry, passion, and tender care to every shoot. Our expertise lies in capturing genuine emotions, heartfelt connections, and those fleeting moments that become cherished memories forever.
                </p>
                
                <div className="about-stats-inline">
                  <div className="stat-inline">
                    <h3>300+</h3>
                    <p>Weddings</p>
                  </div>
                  <div className="stat-inline">
                    <h3>500+</h3>
                    <p>Happy Families</p>
                  </div>
                  <div className="stat-inline">
                    <h3>10+</h3>
                    <p>Years</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Approach Cards */}
      <section className="about-approach-section">
        <div className="container">
          <motion.div 
            className="text-center mb-5"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Our Specializations</h2>
          </motion.div>

          <div className="row g-4">
            <div className="col-md-4">
              <motion.div
                className="approach-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <div className="approach-icon">💍</div>
                <h3 className="approach-title">Wedding Photography</h3>
                <p className="approach-text">
                  Full day coverage with candid moments and posed portraits
                </p>
              </motion.div>
            </div>

            <div className="col-md-4">
              <motion.div
                className="approach-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <div className="approach-icon">💕</div>
                <h3 className="approach-title">Pre-Wedding Shoots</h3>
                <p className="approach-text">
                  Romantic outdoor sessions at stunning locations
                </p>
              </motion.div>
            </div>

            <div className="col-md-4">
              <motion.div
                className="approach-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="approach-icon">👶</div>
                <h3 className="approach-title">Baby Photography</h3>
                <p className="approach-text">
                  Safe, gentle newborn and milestone photography
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Compact Grid */}
      <section className="about-why-section section-padding">
        <div className="container">
          <motion.div 
            className="text-center mb-5"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Why Choose Lv Clicks</h2>
            <p className="section-subtitle">What sets us apart from the rest</p>
          </motion.div>

          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <motion.div 
                className="why-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                viewport={{ once: true }}
              >
                <div className="why-icon">⭐</div>
                <h4>10+ Years Experience</h4>
              </motion.div>
            </div>
            
            <div className="col-md-6 col-lg-3">
              <motion.div 
                className="why-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <div className="why-icon">💎</div>
                <h4>Premium Quality</h4>
              </motion.div>
            </div>
            
            <div className="col-md-6 col-lg-3">
              <motion.div 
                className="why-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="why-icon">⚡</div>
                <h4>Quick Delivery</h4>
              </motion.div>
            </div>
            
            <div className="col-md-6 col-lg-3">
              <motion.div 
                className="why-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <div className="why-icon">💰</div>
                <h4>Affordable Packages</h4>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="about-cta-section">
        <div className="container">
          <motion.div
            className="about-cta-content"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>Ready to Book Your Session?</h2>
            <p>Let's create beautiful memories together</p>
            <div className="about-cta-buttons">
              <Link to="/contact" className="about-cta-btn primary">
                Contact Us Now →
              </Link>
              <Link to="/gallery" className="about-cta-btn secondary">
                View Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;


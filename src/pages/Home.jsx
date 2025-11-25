import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import Services from '../components/Services';
import VideoShowcase from '../components/VideoShowcase';
import AboutSection from '../components/AboutSection';
import GallerySlider from '../components/GallerySlider';
import '../styles/home.css';

const Home = () => {
  return (
    <div className="home-page">
      <HeroSection />
      <Services />
      
      {/* Video Showcase Section */}
      <VideoShowcase />
      
      {/* <AboutSection isFullPage={false} /> */}
      
      <section className="gallery-section section-padding" id="gallery-preview">
        <div className="container gallery-container">
          <motion.div 
            className="text-center mb-5 gallery-header-wrapper"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="gallery-decorative-line"></div>
            <h2 className="section-title gallery-section-title">Our Work</h2>
            <div className="gallery-subtitle-wrapper">
              <span className="gallery-accent-icon">✦</span>
              <p className="section-subtitle">Beautiful moments from weddings, pre-wedding shoots, and baby sessions</p>
              <span className="gallery-accent-icon">✦</span>
            </div>
          </motion.div>
        </div>
        
        {/* Full Width Slider */}
        <motion.div
          className="gallery-slider-full-width"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <GallerySlider />
        </motion.div>
        
        <div className="container gallery-container">
          <motion.div 
            className="text-center mt-5"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Link to="/gallery" className="view-gallery-btn">
              <span>View Full Gallery</span>
              <span className="btn-arrow">→</span>
            </Link>
          </motion.div>
        </div>
        <div className="gallery-bg-pattern"></div>
      </section>

      <section className="testimonials-section section-padding">
        <div className="testimonials-bg-pattern"></div>
        <div className="container">
          <motion.div 
            className="text-center mb-5 testimonials-header"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="testimonials-badge">⭐ Client Reviews ⭐</div>
            <h2 className="section-title testimonials-title">What Our Clients Say</h2>
            <p className="section-subtitle">Testimonials from happy couples and satisfied clients</p>
          </motion.div>
          
          <div className="row">
            <div className="col-md-4 mb-4">
              <motion.div 
                className="testimonial-card"
                initial={{ opacity: 0, x: -50, rotateY: -15 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.03 }}
              >
                <div className="testimonial-stars">★★★★★</div>
                <div className="testimonial-quote">"</div>
                <p className="testimonial-text">
                  Lv Clicks captured our wedding day beautifully! Every moment was perfectly preserved. 
                  Their professionalism and artistic vision exceeded our expectations.
                </p>
                <div className="testimonial-author">
                  <h5 className="client-name">Sarah & Michael</h5>
                  <p className="client-role">Wedding Couple</p>
                </div>
              </motion.div>
            </div>

            <div className="col-md-4 mb-4">
              <motion.div 
                className="testimonial-card"
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.03 }}
              >
                <div className="testimonial-stars">★★★★★</div>
                <div className="testimonial-quote">"</div>
                <p className="testimonial-text">
                  Absolutely amazing work! The portraits came out stunning. The photographer made us 
                  feel comfortable and the results were beyond what we imagined.
                </p>
                <div className="testimonial-author">
                  <h5 className="client-name">Jennifer Thompson</h5>
                  <p className="client-role">Family Portrait Client</p>
                </div>
              </motion.div>
            </div>

            <div className="col-md-4 mb-4">
              <motion.div 
                className="testimonial-card"
                initial={{ opacity: 0, x: 50, rotateY: 15 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ duration: 0.7, delay: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.03 }}
              >
                <div className="testimonial-stars">★★★★★</div>
                <div className="testimonial-quote">"</div>
                <p className="testimonial-text">
                  Professional, creative, and incredibly talented. Our corporate event photos turned 
                  out perfect. Highly recommend Lv Clicks for any photography needs!
                </p>
                <div className="testimonial-author">
                  <h5 className="client-name">David Chen</h5>
                  <p className="client-role">Corporate Client</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact About Section */}
      <section className="compact-about-section section-padding">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="compact-about-content"
              >
                <h2 className="section-title">About Lv Clicks</h2>
                <p className="compact-about-tagline">Specialists in Wedding, Pre-Wedding & Baby Photography</p>
                <p className="compact-about-text">
                  With over 10+ years of experience, we specialize in capturing life's most precious moments. 
                  From your dream wedding to your little one's first smile, we transform emotions into timeless memories.
                </p>
                <div className="compact-stats">
                  <div className="compact-stat">
                    <h3>300+</h3>
                    <p>Weddings</p>
                  </div>
                  <div className="compact-stat">
                    <h3>500+</h3>
                    <p>Happy Families</p>
                  </div>
                  <div className="compact-stat">
                    <h3>10+</h3>
                    <p>Years Experience</p>
                  </div>
                </div>
                <Link to="/about" className="compact-about-btn">
                  Learn More About Us →
                </Link>
              </motion.div>
            </div>
            
            <div className="col-lg-6">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="compact-about-image"
              >
                <img 
                  src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80" 
                  alt="Professional Photographer"
                  loading="lazy"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;


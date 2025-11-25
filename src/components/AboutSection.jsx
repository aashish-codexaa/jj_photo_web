import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import '../styles/about.css';

const AboutSection = ({ isFullPage = false }) => {
  const content = (
    <div className="row align-items-center">
      <div className="col-lg-6 mb-4 mb-lg-0">
        <motion.div 
          className="about-image-wrapper"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img 
            src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80" 
            alt="Photographer at work"
            className="about-image"
          />
        </motion.div>
      </div>

      <div className="col-lg-6">
        <motion.div 
          className="about-content"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="about-title">About Lv Clicks</h2>
          <p className="about-tagline">Capturing Life's Most Precious Moments</p>
          
          <p className="about-text">
            Welcome to Lv Clicks, where we specialize in preserving the most beautiful chapters of your life—weddings, love stories, and the precious early days of your little ones. We believe every moment is a treasure worth capturing.
          </p>
          
          <p className="about-text">
            With over a decade of experience in wedding, pre-wedding, and baby photography, we bring artistry, passion, and tender care to every shoot. Our expertise lies in capturing genuine emotions, heartfelt connections, and those fleeting moments that become cherished memories forever.
          </p>

          {isFullPage && (
            <>
              <p className="about-text">
                Our approach combines technical excellence with creative vision. We use state-of-the-art equipment and innovative techniques to ensure every photograph is a masterpiece. But beyond the technical aspects, we focus on connecting with our clients, understanding their vision, and bringing their dreams to life.
              </p>

              <ul className="about-features">
                <li>Traditional & Destination Wedding Photography</li>
                <li>Romantic Pre-Wedding Photoshoots</li>
                <li>Newborn & Baby Milestone Photography</li>
                <li>Maternity & Family Portraits</li>
                <li>Cinematic Wedding Films & Highlight Videos</li>
                <li>Professional Editing & Custom Albums</li>
              </ul>

              <div className="stats-container">
                <div className="stat-item">
                  <div className="stat-number">300+</div>
                  <div className="stat-label">Weddings Captured</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">500+</div>
                  <div className="stat-label">Happy Families</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">10+</div>
                  <div className="stat-label">Years Experience</div>
                </div>
              </div>
            </>
          )}

          {!isFullPage && (
            <Link to="/about" className="about-btn">
              Learn More About Us
            </Link>
          )}
        </motion.div>
      </div>
    </div>
  );

  return (
    <section className={`about-section ${isFullPage ? 'section-padding' : 'section-padding'}`} id="about">
      <div className="container about-container">
        {!isFullPage && (
          <div className="text-center mb-5">
            <h2 className="section-title">About Us</h2>
            <p className="section-subtitle">Specialists in Wedding, Pre-Wedding & Baby Photography</p>
          </div>
        )}
        {content}
      </div>
    </section>
  );
};

export default AboutSection;


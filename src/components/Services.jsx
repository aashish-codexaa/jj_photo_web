import React from 'react';
import { motion } from 'framer-motion';
import '../styles/services.css';

const Services = () => {
  const services = [
    {
      id: 1,
      icon: '💍',
      title: 'Wedding Photography',
      description: 'Your big day deserves to be captured perfectly. We document every precious moment with artistic vision and heartfelt storytelling.',
      features: ['Full day coverage', 'Candid & posed shots', 'Professional editing', 'Custom photo album'],
      backgroundImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80'
    },
    {
      id: 2,
      icon: '💕',
      title: 'Pre-Wedding Shoots',
      description: 'Celebrate your love story with stunning pre-wedding photography at beautiful locations that reflect your unique bond.',
      features: ['Outdoor locations', 'Multiple outfit changes', 'Creative concepts', 'Same day preview'],
      backgroundImage: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80'
    },
    {
      id: 3,
      icon: '👶',
      title: 'Baby Photography',
      description: 'Capture those precious early moments of your little one with gentle, safe, and adorable baby photoshoots.',
      features: ['Newborn sessions', 'Milestone shoots', 'Safe props & setup', 'Parent-baby photos'],
      backgroundImage: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800&q=80'
    },
    {
      id: 4,
      icon: '🎂',
      title: 'Birthday Shoots',
      description: 'Make birthdays memorable with professional photography that captures the joy, laughter, and special moments.',
      features: ['Cake smash sessions', 'Theme decorations', 'Family photos', 'Digital gallery'],
      backgroundImage: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=800&q=80'
    },
    {
      id: 5,
      icon: '👨‍👩‍👧‍👦',
      title: 'Family Portraits',
      description: 'Timeless family portraits that celebrate your bond and create memories to cherish for generations.',
      features: ['Studio & outdoor', 'Generational photos', 'Pet-friendly sessions', 'Wall art prints'],
      backgroundImage: 'https://images.unsplash.com/photo-1491013516836-7db643ee125a?w=800&q=80'
    },
    {
      id: 6,
      icon: '🎬',
      title: 'Video Coverage',
      description: 'Cinematic wedding films and baby milestone videos that bring your special moments to life beautifully.',
      features: ['Highlight reels', 'Full ceremony coverage', 'Drone footage', 'Same day edits'],
      backgroundImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80'
    }
  ];

  return (
    <section className="services-section section-padding" id="services">
      <div className="services-bg-decoration"></div>
      <div className="services-floating-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      
      <div className="container">
        <motion.div 
          className="text-center mb-5 services-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="services-badge">
            <span className="badge-icon">📸</span>
            <span>Our Services</span>
            <span className="badge-icon">📸</span>
          </div>
          <h2 className="section-title services-title">What We Offer</h2>
          <div className="services-divider"></div>
          <p className="section-subtitle services-subtitle">
            Professional photography services tailored to capture your most precious moments
          </p>
        </motion.div>

        <div className="row services-grid">
          {services.map((service, index) => (
            <div key={service.id} className="col-lg-4 col-md-6 mb-4">
              <motion.div
                className="service-card"
                style={{
                  backgroundImage: `url(${service.backgroundImage})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat'
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.4, 
                  delay: index * 0.05,
                  ease: "easeOut"
                }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <div className="service-card-bg-overlay"></div>
                
                <div className="service-content">
                  <div className="service-icon-wrapper">
                    <div className="service-icon">{service.icon}</div>
                    <div className="icon-glow"></div>
                  </div>
                  
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                  
                  <ul className="service-features">
                    {service.features.map((feature, idx) => (
                      <li key={idx}>
                        <span className="feature-check">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="service-card-overlay"></div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;


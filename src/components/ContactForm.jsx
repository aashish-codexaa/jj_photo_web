import React, { useState } from 'react';
import { motion } from 'framer-motion';
import '../styles/contact.css';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the data to a backend service
    console.log('Form submitted:', formData);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section className="contact-section section-padding" id="contact">
      <div className="container contact-container">
        <div className="text-center mb-5">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Get In Touch
          </motion.h2>
          <motion.p 
            className="section-subtitle"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Let's create something beautiful together
          </motion.p>
        </div>

        <div className="row">
          <div className="col-lg-7 mb-4 mb-lg-0">
            <motion.div 
              className="contact-form-wrapper"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {submitted ? (
                <div className="text-center py-5">
                  <h3 style={{ color: 'var(--accent-color)', marginBottom: '20px' }}>Thank You!</h3>
                  <p>Your message has been sent successfully. We'll get back to you soon!</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Your Name</label>
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email address"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      className="form-control"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message" className="form-label">Your Message</label>
                    <textarea
                      className="form-control"
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your photography needs..."
                      rows="5"
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="submit-btn">
                    Send Message
                  </button>
                </form>
              )}
            </motion.div>
          </div>

          <div className="col-lg-5">
            <motion.div 
              className="contact-info"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="contact-info-item">
                <div className="contact-icon">📍</div>
                <div className="contact-info-content">
                  <h4>Location</h4>
                  <p>123 Photography Street<br/>Creative City, CC 12345</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">📧</div>
                <div className="contact-info-content">
                  <h4>Email</h4>
                  <p>
                    <a href="mailto:info@lvclicks.com">info@lvclicks.com</a><br/>
                    <a href="mailto:bookings@lvclicks.com">bookings@lvclicks.com</a>
                  </p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">📱</div>
                <div className="contact-info-content">
                  <h4>Phone</h4>
                  <p>
                    <a href="tel:+1234567890">+1 (234) 567-890</a><br/>
                    <a href="tel:+0987654321">+0 (987) 654-321</a>
                  </p>
                </div>
              </div>

              <div className="social-links">
                <a href="https://facebook.com" className="social-link" target="_blank" rel="noopener noreferrer">
                  <span>f</span>
                </a>
                <a href="https://instagram.com" className="social-link" target="_blank" rel="noopener noreferrer">
                  <span>📷</span>
                </a>
                <a href="https://twitter.com" className="social-link" target="_blank" rel="noopener noreferrer">
                  <span>🐦</span>
                </a>
                <a href="https://pinterest.com" className="social-link" target="_blank" rel="noopener noreferrer">
                  <span>📌</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;


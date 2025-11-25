import React, { useState } from 'react';
import { motion } from 'framer-motion';
import FAQSchema from '../components/FAQSchema';
import '../styles/contact-page.css';

const Contact = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const faqs = [
    {
      question: 'How far in advance should I book?',
      answer: 'We recommend booking at least 3-6 months in advance, especially for weddings. However, we\'ll do our best to accommodate last-minute requests based on availability.'
    },
    {
      question: 'What\'s included in your packages?',
      answer: 'Our packages include professional photography coverage, professionally edited high-resolution images, online gallery access, and consultation sessions. Contact us for detailed package information tailored to your needs.'
    },
    {
      question: 'How long until we receive our photos?',
      answer: 'Wedding photos typically take 4-6 weeks, pre-wedding shoots 2-3 weeks, and baby sessions 1-2 weeks. We provide sneak peeks within 48 hours!'
    },
    {
      question: 'Do you travel for destination shoots?',
      answer: 'Absolutely! We love destination photography and have experience shooting at various locations across the country. Travel fees may apply depending on distance.'
    }
  ];

  return (
    <div className="contact-page">
      <FAQSchema faqs={faqs} />
      {/* Enhanced Hero Section */}
      <section className="contact-page-hero">
        <div className="contact-hero-bg"></div>
        <div className="contact-hero-overlay"></div>
        <div className="contact-hero-particles"></div>
        
        <div className="container">
          <motion.div
            className="contact-hero-content"
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.div 
              className="contact-hero-badge"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              📧 Let's Connect
            </motion.div>
            
            <motion.h1 
              className="contact-hero-title"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Get In Touch
            </motion.h1>
            
            <motion.p 
              className="contact-hero-subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Let's discuss how we can capture your special moments beautifully
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Quick Contact Info Cards */}
      <section className="contact-info-cards-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4">
              <motion.a
                href="tel:+1234567890"
                className="info-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="info-card-icon">📞</div>
                <h3>Call Us</h3>
                <p>+1 (234) 567-890</p>
                <span className="info-card-arrow">→</span>
              </motion.a>
            </div>
            
            <div className="col-md-4">
              <motion.a
                href="mailto:info@jjclicks.com"
                className="info-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="info-card-icon">📧</div>
                <h3>Email Us</h3>
                <p>info@jjclicks.com</p>
                <span className="info-card-arrow">→</span>
              </motion.a>
            </div>
            
            <div className="col-md-4">
              <motion.div
                className="info-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <div className="info-card-icon">📍</div>
                <h3>Visit Us</h3>
                <p>123 Photography Street<br/>Creative City</p>
                <span className="info-card-arrow">→</span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form-section section-padding">
        <div className="container">
          <div className="row align-items-start">
            <div className="col-lg-5 mb-5 mb-lg-0">
              <motion.div
                className="contact-info-content"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="contact-form-title">Let's Work Together</h2>
                <p className="contact-form-description">
                  Whether it's your dream wedding, a romantic pre-wedding shoot, or precious moments with your little one, we'd love to hear from you.
                </p>
                
                <div className="contact-features">
                  <div className="contact-feature-item">
                    <span className="feature-check">✓</span>
                    <span>Free consultation</span>
                  </div>
                  <div className="contact-feature-item">
                    <span className="feature-check">✓</span>
                    <span>Quick response time</span>
                  </div>
                  <div className="contact-feature-item">
                    <span className="feature-check">✓</span>
                    <span>Customized packages</span>
                  </div>
                </div>
                
                <div className="contact-social-section">
                  <h4>Follow Us</h4>
                  <div className="contact-social-links">
                    <a href="#" className="contact-social-link">📘</a>
                    <a href="#" className="contact-social-link">📷</a>
                    <a href="#" className="contact-social-link">🐦</a>
                    <a href="#" className="contact-social-link">📌</a>
                  </div>
                </div>
              </motion.div>
            </div>
            
            <div className="col-lg-7">
              <motion.div
                className="contact-form-wrapper-page"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <ContactFormContent />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section with Accordion */}
      <section className="faq-section">
        <div className="container">
          <motion.div 
            className="text-center mb-5"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">Quick answers to common questions</p>
          </motion.div>

          <div className="row">
            <div className="col-lg-8 mx-auto">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  className={`faq-item ${openFAQ === index ? 'active' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  onClick={() => toggleFAQ(index)}
                >
                  <div className="faq-question">
                    <h4>{faq.question}</h4>
                    <span className="faq-toggle">{openFAQ === index ? '−' : '+'}</span>
                  </div>
                  <motion.div
                    className="faq-answer"
                    initial={false}
                    animate={{ 
                      height: openFAQ === index ? 'auto' : 0,
                      opacity: openFAQ === index ? 1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Simple Contact Form Component
const ContactFormContent = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for contacting us! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', service: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form-inner">
      <div className="form-row">
        <div className="form-group-page">
          <label>Your Name *</label>
          <input 
            type="text" 
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            required
          />
        </div>
        
        <div className="form-group-page">
          <label>Email Address *</label>
          <input 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            required
          />
        </div>
      </div>
      
      <div className="form-row">
        <div className="form-group-page">
          <label>Phone Number</label>
          <input 
            type="tel" 
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+1 (234) 567-890"
          />
        </div>
        
        <div className="form-group-page">
          <label>Service Type</label>
          <select 
            name="service"
            value={formData.service}
            onChange={handleChange}
          >
            <option value="">Select Service</option>
            <option value="wedding">Wedding Photography</option>
            <option value="pre-wedding">Pre-Wedding Shoot</option>
            <option value="baby">Baby Photography</option>
            <option value="birthday">Birthday Shoot</option>
            <option value="family">Family Portrait</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>
      
      <div className="form-group-page">
        <label>Your Message *</label>
        <textarea 
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your event or session..."
          rows="5"
          required
        ></textarea>
      </div>
      
      <button type="submit" className="contact-submit-btn">
        <span>Send Message</span>
        <span className="btn-icon">→</span>
      </button>
    </form>
  );
};

export default Contact;


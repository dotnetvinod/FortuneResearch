import { useState } from 'react';
import { motion } from 'framer-motion';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', company: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <motion.div 
            className="contact-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="contact-info">
              <h1>Contact Us</h1>
              <p className="contact-subtitle">Contact us today for accurate list...!</p>
              <div className="contact-details">
                <p><span className="icon">📞</span> <a href="https://wa.me/918691863897" target="_blank" rel="noopener noreferrer" className="whatsapp-link">+91-8691863897</a></p>
                <p><span className="icon">✉️</span> admin@fortuneresearch.in</p>
              </div>
              <div className="social-icons">
                <a href="https://facebook.com/fortuneresearch" target="_blank" rel="noopener noreferrer">f</a>
                <a href="https://linkedin.com/company/fortuneresearch" target="_blank" rel="noopener noreferrer">in</a>
                <a href="https://wa.me/918691863897" target="_blank" rel="noopener noreferrer">💬</a>
              </div>
            </div>
            <div className="contact-form-wrapper">
              <form onSubmit={handleSubmit} className="contact-form">
                <p className="form-title">Please Send Us Your Requirement Below And We Will Get In Touch With You Shortly.</p>
                <div className="form-row">
                  <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
                  <input type="text" name="company" placeholder="Company" value={formData.company} onChange={handleChange} />
                </div>
                <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                <textarea name="message" placeholder="Message" rows="5" value={formData.message} onChange={handleChange}></textarea>
                <button type="submit" className="submit-btn">Send</button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="chat-section">
        <div className="container">
          <motion.div 
            className="chat-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="chat-illustration">
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600" alt="Chat support" />
            </div>
            <div className="chat-text">
              <p className="chat-intro">Chat With Us Now!</p>
              <h2>Sales & Support Chat Available 24/7</h2>
              <p className="chat-desc">Get Expert Assistance on Chat</p>
              <button className="chat-btn">CHAT NOW →</button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="visit-section">
        <div className="container">
          <motion.div 
            className="visit-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="visit-icon">📍</div>
            <h2>Visit Our Office</h2>
            <div className="map-address-bar">
              Lokhandwala Township, Kandivali East - 400101, Mumbai, Maharashtra, India
            </div>
            <div className="map-container">
              <iframe 
                title="Fortune Research Location - Lokhandwala Township, Kandivali East"
                src="https://www.openstreetmap.org/export/embed.html?bbox=72.855%2C19.195%2C72.878%2C19.215&layer=mapnik&marker=19.2044%2C72.8667"
                width="100%" 
                height="400" 
                style={{ border: 0, borderRadius: '12px' }} 
                loading="lazy"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

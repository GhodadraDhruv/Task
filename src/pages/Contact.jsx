import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('BytesBizz Contact Form:', formData);
    alert('Message sent! Our team will reach out shortly.');
    setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
  };

  return (
    <div className="contact-wrapper">
      {/* Header Section */}
      <header className="contact-hero">
        <div className="container">
          <span className="badge">Support 24/7</span>
          <h1>Let's Start a <span className="brand-text">Conversation</span></h1>
          <p>
            Have questions about BytesBizz v2.0? Our technical team is 
            ready to help you scale your next big idea.
          </p>
        </div>
      </header>

      <section className="contact-body">
        <div className="container">
          <div className="contact-grid">
            
            {/* Contact Information */}
            <div className="contact-info">
              <div className="info-card">
                <h3 style={{color:"white"}}>Technical Support</h3>
                <p>Troubleshoot integration issues with our lead engineers.</p>
                <span className="contact-link">support@bytesbizz.com</span>
              </div>
              <div className="info-card">
                <h3 style={{color:"white"}}>Sales & Partnerships</h3>
                <p>Interested in enterprise-grade custom solutions?</p>
                <span className="contact-link">sales@bytesbizz.com</span>
              </div>
              <div className="info-card">
                <h3 style={{color:"white"}}>Global Office</h3>
                <p>123 Tech Plaza, Innovation Way<br />San Francisco, CA 94103</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="form-card">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input 
                    type="text" 
                    name="name" 
                    placeholder="John Doe" 
                    value={formData.name}
                    onChange={handleChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Work Email</label>
                  <input 
                    type="email" 
                    name="email" 
                    placeholder="name@company.com" 
                    value={formData.email}
                    onChange={handleChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Inquiry Type</label>
                  <select name="subject" value={formData.subject} onChange={handleChange}>
                    <option>General Inquiry</option>
                    <option>Technical Support</option>
                    <option>Billing</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea 
                    name="message" 
                    rows="4" 
                    placeholder="Tell us how we can help..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn-primary full-width">Send Message</button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
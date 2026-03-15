import React, { useState } from 'react'
import '../css/Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validate form
    if (!formData.name || !formData.mobile || !formData.email || !formData.message) {
      alert('Please fill in all fields')
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email')
      return
    }

    // Mobile validation
    const mobileRegex = /^[0-9]{10,}$/
    if (!mobileRegex.test(formData.mobile.replace(/\D/g, ''))) {
      alert('Please enter a valid mobile number (at least 10 digits)')
      return
    }

    // Here you would typically send data to a server
    console.log('Form submitted:', formData)
    
    // Show success message
    setSubmitted(true)
    
    // Reset form after 2 seconds
    setTimeout(() => {
      setFormData({ name: '', mobile: '', email: '', message: '' })
      setSubmitted(false)
    }, 2000)
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-container">
        <div className='contact-header' data-aos="fade-up">
          <h2 className="contact-title">Get In Touch</h2>
          <p className="contact-subtitle">Have a project in mind? Let's talk about it</p>
        </div>

        <div className="contact-content">
          {/* Contact Info */}
          <div className="contact-info" data-aos="fade-right" data-aos-delay="150">
            <div className="info-item">
              <div className="info-icon">📧</div>
              <div className="info-text">
                <h3>Email</h3>
                <p>hello@rishabh.com</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon">📱</div>
              <div className="info-text">
                <h3>Phone</h3>
                <p>+91 (000) 000-0000</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon">📍</div>
              <div className="info-text">
                <h3>Location</h3>
                <p>Your City, Your State</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form className="contact-form" onSubmit={handleSubmit} data-aos="fade-left" data-aos-delay="250">
            {submitted && (
              <div className="success-message">
                ✅ Thank you! I'll get back to you soon.
              </div>
            )}

            {/* Name Field */}
            <div className="form-group">
              <label htmlFor="name" className="form-label">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="form-input"
                required
              />
            </div>

            {/* Mobile Field */}
            <div className="form-group">
              <label htmlFor="mobile" className="form-label">Mobile Number</label>
              <input
                type="tel"
                id="mobile"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                placeholder="+91 (000) 000-0000"
                className="form-input"
                required
              />
            </div>

            {/* Email Field */}
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                className="form-input"
                required
              />
            </div>

            {/* Message Textarea */}
            <div className="form-group">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                className="form-textarea"
                rows="5"
                required
              ></textarea>
            </div>

            {/* Submit Button */}
            <button type="submit" className="submit-button">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact

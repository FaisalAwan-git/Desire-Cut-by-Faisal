import React from 'react';

const Contact = () => {
  return (
    <div className="page contact-page">
      <h2>Contact Us</h2>
      <div className="contact-container">
        <div className="contact-info">
          <h3>Visit Us</h3>
          <p>Shop 12, DHA Phase 6, Lahore</p>
          <h3>Call Us</h3>
          <p>+92 300 1234567</p>
          <h3>Email Us</h3>
          <p>info@desirecut.com</p>
        </div>
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label>Name</label>
            <input type="text" placeholder="Your Name" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="Your Email" />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea placeholder="Your Message" rows="5"></textarea>
          </div>
          <button type="submit" className="btn btn-primary">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;

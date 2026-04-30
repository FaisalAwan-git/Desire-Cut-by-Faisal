import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, Star } from 'lucide-react';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Premium Grooming. <br/> Impeccable Style.</h1>
          <p>Experience the finest haircuts and beard styling at Desire Cut by Faisal. Where tradition meets modern precision.</p>
          <Link to="/appointments" className="btn btn-primary btn-lg">Book Your Appointment</Link>
        </div>
      </section>

      {/* Info Banner */}
      <section className="info-banner">
        <div className="info-item">
          <MapPin size={32} />
          <div>
            <h4>Location</h4>
            <p>Shop 12, DHA Phase 6, Lahore</p>
          </div>
        </div>
        <div className="info-item">
          <Clock size={32} />
          <div>
            <h4>Opening Hours</h4>
            <p>Mon - Sun: 9:00 AM - 9:00 PM</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="about-image">
          <img src="/faisal.png" alt="Master Barber Faisal" />
        </div>
        <div className="about-text">
          <h2>Meet The Master Barber</h2>
          <p className="subtitle">Crafting confidence with every cut.</p>
          <p>
            With over a decade of experience, Faisal has mastered the art of men's grooming. 
            From classic gentleman cuts to modern fades and precise beard sculpts, Desire Cut is 
            your sanctuary for premium styling and relaxation. 
          </p>
          <p>
            We don't just cut hair—we elevate your personal brand. 
            Step in, relax with a hot towel, and leave looking your absolute best.
          </p>
          <Link to="/contact" className="btn btn-outline">Contact Us</Link>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-menu-section">
        <div className="section-header">
          <h2>Our Services</h2>
          <p>Premium treatments tailored for the modern man</p>
        </div>
        <div className="services-grid">
          <div className="service-item">
            <div className="service-header">
              <h3>Signature Haircut</h3>
              <span className="price">Rs. 2000</span>
            </div>
            <p>Consultation, precision cut, wash, and premium styling.</p>
          </div>
          <div className="service-item">
            <div className="service-header">
              <h3>Skin Fade</h3>
              <span className="price">Rs. 2500</span>
            </div>
            <p>Zero-gap fade with seamless blending and sharp lineups.</p>
          </div>
          <div className="service-item">
            <div className="service-header">
              <h3>Beard Sculpting (Khat)</h3>
              <span className="price">Rs. 1000</span>
            </div>
            <p>Trimming, shaping, straight razor lineup, and beard oil treatment.</p>
          </div>
          <div className="service-item">
            <div className="service-header">
              <h3>Royal Hot Towel Shave</h3>
              <span className="price">Rs. 1500</span>
            </div>
            <p>Traditional straight razor shave with hot towels and luxury lather.</p>
          </div>
          <div className="service-item">
            <div className="service-header">
              <h3>The "Desire Cut" Package</h3>
              <span className="price">Rs. 3500</span>
            </div>
            <p>Haircut, beard sculpt, and a relaxing scalp massage.</p>
          </div>
          <div className="service-item">
            <div className="service-header">
              <h3>Kids Haircut</h3>
              <span className="price">Rs. 1500</span>
            </div>
            <p>Patience and precision for the young gentlemen (Under 12).</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <h2>What Our Clients Say</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="stars">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#c084fc" color="#c084fc" />)}
            </div>
            <p>"Best fade I've ever had. Faisal takes his time and makes sure every detail is perfect. Highly recommend!"</p>
            <h4>- Ahmed Ali</h4>
          </div>
          <div className="testimonial-card">
            <div className="stars">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#c084fc" color="#c084fc" />)}
            </div>
            <p>"The royal shave is an experience everyone needs to try. The atmosphere is relaxing and premium."</p>
            <h4>- Kamran Khan</h4>
          </div>
          <div className="testimonial-card">
            <div className="stars">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#c084fc" color="#c084fc" />)}
            </div>
            <p>"Found my new regular spot. Professional, clean, and incredible results every single time."</p>
            <h4>- Omar S.</h4>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cta-section">
        <h2>Ready for an Upgrade?</h2>
        <p>Book your spot today and experience grooming at its finest.</p>
        <Link to="/appointments" className="btn btn-primary btn-lg">Book Now</Link>
      </section>
    </div>
  );
};

export default Home;

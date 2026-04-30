import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {new Date().getFullYear()} Desire Cut by Faisal. All rights reserved.</p>
        <p>Premium Grooming & Style.</p>
      </div>
    </footer>
  );
};

export default Footer;

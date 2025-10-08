import React from 'react';

const Footer = () => {
  const footerStyle = {
    backgroundColor: '#e0d8d8ff',
    textAlign: 'center',
    padding: '15px 0',
    marginTop: '40px'
  };

  return (
    <footer style={footerStyle}>
      <p>&copy; 2025 My Website. All rights reserved.</p>
    </footer>
  );
};

export default Footer;

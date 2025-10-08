import React from 'react';

const Header = () => {
  const headerStyle = {
    backgroundColor: '#282c34',
    color: 'white',
    padding: '20px 0',
    textAlign: 'center'
  };

  const navStyle = {
    marginTop: '10px',
  };

  const linkStyle = {
    color: '#61dafb',
    margin: '0 10px',
    textDecoration: 'none',
  };

  return (
    <header style={headerStyle}>
      <h1>My Website</h1>
      <nav style={navStyle}>
        <a href="/" style={linkStyle}>Home</a>
        <a href="/about" style={linkStyle}>About</a>
      </nav>
    </header>
  );
};

export default Header;

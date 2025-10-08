import React from 'react';

const Button = ({ label, onClick }) => {
  const buttonStyle = {
    backgroundColor: '#61dafb',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px'
  };

  return (
    <button style={buttonStyle} onClick={onClick}>
      {label}
    </button>
  );
};

export default Button;

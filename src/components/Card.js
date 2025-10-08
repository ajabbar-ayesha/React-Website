import React from 'react';

const Card = ({ title, description }) => {
  const cardStyle = {
    border: '1px solid #282c34',
    borderRadius: '8px',
    padding: '15px',
    margin: '10px',
    width: '250px',
    backgroundcolor:'#bee2ecff',
    boxShadow: '0 2px 5px rgba(20, 18, 18, 0.1)',
    textAlign: 'left',
  };

  const titleStyle = {
    fontSize: '18px',
    marginBottom: '10px',
  };

  return (
    <div style={cardStyle}>
      <h3 style={titleStyle}>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default Card;

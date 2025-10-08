import React, { useState } from 'react';

const InputForm = () => {
  const [inputValue, setInputValue] = useState('');

  const formStyle = {
    marginBottom: '30px',
  };

  const inputStyle = {
    padding: '10px',
    fontSize: '16px',
    width: '60%',
    marginRight: '10px'
  };

  const buttonStyle = {
    padding: '10px 15px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    fontSize: '16px',
    cursor: 'pointer'
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Submitted: ${inputValue}`);
    setInputValue('');
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <input
        type="text"
        placeholder="Enter something..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        style={inputStyle}
      />
      <br></br>
      <br></br>
      <br></br>
      <button type="submit" style={buttonStyle}>Submit</button>
    </form>
  );
};

export default InputForm;

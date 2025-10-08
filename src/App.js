import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Button from './components/Button';
import Card from './components/Card';
import InputForm from './components/InputForm';

function App() {
  const appStyle = {
    fontFamily: 'Arial, sans-serif',
    textAlign: 'center',
    padding: '20px',
    backgroundColor: '#f1e2e2ff', 
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  };

  const mainContentStyle = {
    flex: 1,
    maxWidth: '900px',
    margin: '0 auto',
  };

  const cardContainerStyle = {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginTop: '20px',
  };

  const sectionStyle = {
    marginBottom: '50px',
  };

  const handleButtonClick = () => {
    alert("You clicked the button!");
  };

  return (
    <div style={appStyle}>
      <Header />

      <main style={mainContentStyle}>
        <section style={sectionStyle}>
          <h2>Welcome to My Website</h2>
          <p>This site showcases some basic React components .</p>
        </section>

        <section style={sectionStyle}>
          <h2>CONTACT FORM</h2>
          <br></br>
          <InputForm />
        </section>

        <section style={sectionStyle}>
          <h2>CARD</h2>
          <div style={cardContainerStyle}>
            <Card title="Card One" description="This is the first card." />
            <Card title="Card Two" description="This is the second card." />
            <Card title="Card Three" description="This is the third card." />
          </div>
        </section>

        <section style={sectionStyle}>
          <h3></h3>
          <Button label="Click Me" onClick={handleButtonClick} />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;

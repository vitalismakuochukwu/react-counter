import React, { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);


  const handleDecrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };


  const handleIncrement = () => {
    if (count < 30) {
      setCount(count + 1);
    }
  };

  const buttonStyle = {
    padding: '10px 20px',
    fontSize: '16px',
    margin: '5px',
    cursor: 'pointer',
    borderRadius: '5px',
    border: '1px solid #ccc',
    backgroundColor: '#f9f9f9'
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '20px' }}>
      <h1>{count}</h1>
      
      {/* Decrement button */}
      <button onClick={handleDecrement} style={buttonStyle}>
        Decrement
      </button>

      {/* Increment button */}
      <button onClick={handleIncrement} style={buttonStyle}>
        Increment
      </button>
    </div>
  );
}

export default App;
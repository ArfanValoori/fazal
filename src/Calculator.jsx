import React, { useState } from 'react';

const Calculator = () => {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const handleOperation = (type) => {
    if (num1 === '' || num2 === '') {
      setError('Please enter both numbers');
      setResult('');
      return;
    }

    const a = parseFloat(num1);
    const b = parseFloat(num2);

    if (isNaN(a) || isNaN(b)) {
      setError('Invalid input');
      setResult('');
      return;
    }

    setError('');

    switch (type) {
      case 'add':
        setResult(a + b);
        break;
      case 'sub':
        setResult(a - b);
        break;
      case 'mul':
        setResult(a * b);
        break;
      case 'div':
        if (b === 0) {
          setError('Cannot divide by zero');
          setResult('');
        } else {
          setResult(a / b);
        }
        break;
      default:
        setResult('');
    }
  };

  return (
    <div>
      <h2>Simple Calculator</h2>

      <input
        type="number"
        placeholder="Enter Number 1"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />
      <br />
      <input
        type="number"
        placeholder="Enter Number 2"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />
      <br /><br />

      <button onClick={() => handleOperation('add')}>Add</button>
      <button onClick={() => handleOperation('sub')}>Subtract</button>
      <button onClick={() => handleOperation('mul')}>Multiply</button>
      <button onClick={() => handleOperation('div')}>Divide</button>

      <br /><br />

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {result !== '' && <h3>Result: {result}</h3>}
    </div>
  );
};

export default Calculator;

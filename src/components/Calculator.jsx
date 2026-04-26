import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  
  const handleNumber = (num) => {
    if (num === '.' && display.includes('.')) return;
    if (display === '0' && num !== '.') {
      setDisplay(num);
    } else {
      setDisplay(display + num);
    }
  };

  const handleOperator = (op) => {
    setEquation(equation + display + ' ' + op + ' ');
    setDisplay('0');
  };

  const calculate = () => {
    try {
      // Basic safe evaluation for a simple calculator
      const fullEquation = equation + display;
      // Using new Function instead of eval for slightly better safety
      const result = new Function('return ' + fullEquation)();
      setDisplay(String(result));
      setEquation('');
    } catch (e) {
      setDisplay('Error');
    }
  };

  const clear = () => {
    setDisplay('0');
    setEquation('');
  };

  const buttonStyle = {
    padding: '1rem',
    fontSize: '1.25rem',
    fontWeight: '600',
    border: '1px solid var(--border-color)',
    borderRadius: '8px',
    backgroundColor: 'var(--card-bg)',
    cursor: 'pointer',
    transition: 'all 0.2s'
  };

  const operatorStyle = {
    ...buttonStyle,
    backgroundColor: '#e0f2fe',
    color: 'var(--primary-color)',
    borderColor: '#bae6fd'
  };

  return (
    <div>
      <div className="page-header">
        <Link to="/" className="btn-back">
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
        <h2>Calculator</h2>
      </div>

      <div className="app-wrapper" style={{ maxWidth: '400px' }}>
        <div style={{ 
          backgroundColor: '#f1f5f9', 
          padding: '1.5rem', 
          borderRadius: '8px', 
          marginBottom: '1.5rem',
          textAlign: 'right',
          border: '1px solid var(--border-color)'
        }}>
          <div style={{ color: 'var(--text-light)', minHeight: '1.5rem', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
            {equation}
          </div>
          <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--text-color)', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {display}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
          <button style={{...buttonStyle, gridColumn: 'span 3', backgroundColor: '#fee2e2', color: '#ef4444', borderColor: '#fecaca'}} onClick={clear}>Clear</button>
          <button style={operatorStyle} onClick={() => handleOperator('/')}>÷</button>

          <button style={buttonStyle} onClick={() => handleNumber('7')}>7</button>
          <button style={buttonStyle} onClick={() => handleNumber('8')}>8</button>
          <button style={buttonStyle} onClick={() => handleNumber('9')}>9</button>
          <button style={operatorStyle} onClick={() => handleOperator('*')}>×</button>

          <button style={buttonStyle} onClick={() => handleNumber('4')}>4</button>
          <button style={buttonStyle} onClick={() => handleNumber('5')}>5</button>
          <button style={buttonStyle} onClick={() => handleNumber('6')}>6</button>
          <button style={operatorStyle} onClick={() => handleOperator('-')}>-</button>

          <button style={buttonStyle} onClick={() => handleNumber('1')}>1</button>
          <button style={buttonStyle} onClick={() => handleNumber('2')}>2</button>
          <button style={buttonStyle} onClick={() => handleNumber('3')}>3</button>
          <button style={operatorStyle} onClick={() => handleOperator('+')}>+</button>

          <button style={{...buttonStyle, gridColumn: 'span 2'}} onClick={() => handleNumber('0')}>0</button>
          <button style={buttonStyle} onClick={() => handleNumber('.')}>.</button>
          <button style={{...operatorStyle, backgroundColor: 'var(--primary-color)', color: 'white', borderColor: 'var(--primary-hover)'}} onClick={calculate}>=</button>
        </div>
      </div>
    </div>
  );
};

export default Calculator;

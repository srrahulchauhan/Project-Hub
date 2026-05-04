// =============================================
// Calculator.jsx — Functional Calculator
// =============================================
// Yeh component ek working calculator hai.
// Features:
//   🔢 Number buttons (0-9) aur decimal point
//   ➕➖✖️➗ Arithmetic operators
//   = se result calculate karta hai
//   Clear button se sab reset hota hai
// Two states: display (current number) + equation (puri expression)

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const Calculator = () => {
  // display: Calculator ki screen pe jo dikhta hai (current number)
  const [display, setDisplay] = useState('0');

  // equation: Puri expression jisme operator aur pehle ke numbers hain
  // Example: "5 + 3 *" — jab = dabate hain toh display ke saath milake calculate hota hai
  const [equation, setEquation] = useState('');

  // -----------------------------------------------
  // handleNumber: Number ya decimal button press karne par
  // num → jo button press hua ("0"-"9" ya ".")
  // -----------------------------------------------
  const handleNumber = (num) => {
    // Agar already decimal point hai toh dobara mat daalo
    if (num === '.' && display.includes('.')) return;

    if (display === '0' && num !== '.') {
      // Agar display "0" hai toh uski jagah naya number show karo
      setDisplay(num);
    } else {
      // Warna existing display ke saath number jodo
      setDisplay(display + num);
    }
  };

  // -----------------------------------------------
  // handleOperator: Operator button press karne par (+, -, *, /)
  // op → operator character
  // -----------------------------------------------
  const handleOperator = (op) => {
    // Current display + operator ko equation mein add karo
    setEquation(equation + display + ' ' + op + ' ');
    // Display reset karo — ab user next number type karega
    setDisplay('0');
  };

  // -----------------------------------------------
  // calculate: "=" button press hone par result nikalta hai
  // -----------------------------------------------
  const calculate = () => {
    try {
      // Puri equation banao: equation string + current display value
      const fullEquation = equation + display;

      // new Function('return ' + fullEquation)() — JavaScript expression evaluate karta hai
      // Example: new Function('return 5 + 3 * 2')() → 11
      // Note: eval() se thoda safe alternative hai new Function()
      const result = new Function('return ' + fullEquation)();

      setDisplay(String(result)); // Result ko string mein convert karke display karo
      setEquation('');            // Equation clear karo naye calculation ke liye
    } catch (e) {
      // Agar koi galat expression ho toh "Error" dikhao
      setDisplay('Error');
    }
  };

  // -----------------------------------------------
  // clear: Sab kuch reset karta hai
  // -----------------------------------------------
  const clear = () => {
    setDisplay('0');
    setEquation('');
  };

  // -----------------------------------------------
  // buttonStyle: Normal number buttons ka shared style
  // Ek jagah define karo, saare buttons use karenge
  // -----------------------------------------------
  const buttonStyle = {
    padding: '1rem',
    fontSize: '1.25rem',
    fontWeight: '600',
    border: '1px solid var(--border-color)',
    borderRadius: '8px',
    backgroundColor: 'var(--card-bg)',
    cursor: 'pointer',
    transition: 'all 0.2s' // Hover effect smooth karta hai
  };

  // operatorStyle: Operator buttons ka style — number buttons se alag dikhte hain
  // Spread operator (...buttonStyle) se buttonStyle copy karke upar se customize kiya
  const operatorStyle = {
    ...buttonStyle,
    backgroundColor: '#e0f2fe', // Light blue background
    color: 'var(--primary-color)',
    borderColor: '#bae6fd'
  };

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <Link to="/" className="btn-back">
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
        <h2>Calculator</h2>
      </div>

      <div className="app-wrapper" style={{ maxWidth: '400px' }}>

        {/* Display Screen — equation aur current number dikhata hai */}
        <div style={{
          backgroundColor: '#f1f5f9',
          padding: '1.5rem',
          borderRadius: '8px',
          marginBottom: '1.5rem',
          textAlign: 'right',
          border: '1px solid var(--border-color)'
        }}>
          {/* Upar: Equation (small text) — ongoing expression */}
          <div style={{ color: 'var(--text-light)', minHeight: '1.5rem', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
            {equation}
          </div>
          {/* Neeche: Current number (large text) */}
          <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--text-color)', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {display}
          </div>
        </div>

        {/* Button Grid — 4 columns ka CSS Grid layout */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>

          {/* Clear button — 3 columns span karta hai (gridColumn: 'span 3') */}
          <button style={{...buttonStyle, gridColumn: 'span 3', backgroundColor: '#fee2e2', color: '#ef4444', borderColor: '#fecaca'}} onClick={clear}>Clear</button>
          {/* Division operator */}
          <button style={operatorStyle} onClick={() => handleOperator('/')}>÷</button>

          {/* Row 2: 7, 8, 9, × */}
          <button style={buttonStyle} onClick={() => handleNumber('7')}>7</button>
          <button style={buttonStyle} onClick={() => handleNumber('8')}>8</button>
          <button style={buttonStyle} onClick={() => handleNumber('9')}>9</button>
          <button style={operatorStyle} onClick={() => handleOperator('*')}>×</button>

          {/* Row 3: 4, 5, 6, - */}
          <button style={buttonStyle} onClick={() => handleNumber('4')}>4</button>
          <button style={buttonStyle} onClick={() => handleNumber('5')}>5</button>
          <button style={buttonStyle} onClick={() => handleNumber('6')}>6</button>
          <button style={operatorStyle} onClick={() => handleOperator('-')}>-</button>

          {/* Row 4: 1, 2, 3, + */}
          <button style={buttonStyle} onClick={() => handleNumber('1')}>1</button>
          <button style={buttonStyle} onClick={() => handleNumber('2')}>2</button>
          <button style={buttonStyle} onClick={() => handleNumber('3')}>3</button>
          <button style={operatorStyle} onClick={() => handleOperator('+')}>+</button>

          {/* Row 5: 0 (2 columns), decimal, equals */}
          <button style={{...buttonStyle, gridColumn: 'span 2'}} onClick={() => handleNumber('0')}>0</button>
          <button style={buttonStyle} onClick={() => handleNumber('.')}>.</button>
          {/* = button — primary color se highlight kiya, calculate() call karta hai */}
          <button style={{...operatorStyle, backgroundColor: 'var(--primary-color)', color: 'white', borderColor: 'var(--primary-hover)'}} onClick={calculate}>=</button>
        </div>
      </div>
    </div>
  );
};

export default Calculator;

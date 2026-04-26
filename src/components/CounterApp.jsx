import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Plus, Minus, RotateCcw } from 'lucide-react';

const CounterApp = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <div className="page-header">
        <Link to="/" className="btn-back">
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
        <h2>Counter App</h2>
      </div>

      <div className="app-wrapper" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
        <h3 style={{ marginBottom: '2rem', color: 'var(--text-light)' }}>Current Count</h3>
        
        <div style={{ 
          fontSize: '5rem', 
          fontWeight: '700', 
          color: count < 0 ? '#ef4444' : 'var(--primary-color)',
          marginBottom: '2rem',
          lineHeight: '1'
        }}>
          {count}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <button 
            className="btn btn-secondary" 
            onClick={() => setCount(count - 1)}
            style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
          >
            <Minus size={18} /> Decrease
          </button>
          
          <button 
            className="btn btn-secondary" 
            onClick={() => setCount(0)}
            style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
          >
            <RotateCcw size={18} /> Reset
          </button>
          
          <button 
            className="btn" 
            onClick={() => setCount(count + 1)}
            style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
          >
            <Plus size={18} /> Increase
          </button>
        </div>
      </div>
    </div>
  );
};

export default CounterApp;

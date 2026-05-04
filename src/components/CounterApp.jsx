// =============================================
// CounterApp.jsx — Simple Counter Application
// =============================================
// Yeh component ek basic counter hai.
// Features:
//   ➕ Increase (count badho)
//   ➖ Decrease (count ghato)
//   🔄 Reset (0 pe wapas aao)
// Count negative ho sakta hai — color red ho jaata hai

import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Lucide React icons:
// ArrowLeft → Back button
// Plus      → Increase button icon
// Minus     → Decrease button icon
// RotateCcw → Reset button icon (circular arrow)
import { ArrowLeft, Plus, Minus, RotateCcw } from 'lucide-react';

const CounterApp = () => {
  // count: Counter ki current value — initial value 0 hai
  const [count, setCount] = useState(0);

  return (
    <div>
      {/* Page Header — Back button aur title */}
      <div className="page-header">
        <Link to="/" className="btn-back">
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
        <h2>Counter App</h2>
      </div>

      {/* App Wrapper — Counter ka main UI */}
      <div className="app-wrapper" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
        <h3 style={{ marginBottom: '2rem', color: 'var(--text-light)' }}>Current Count</h3>

        {/* Count Display:
            - Negative hone par color red (#ef4444) ho jaata hai
            - Positive/zero hone par primary-color (blue) rehta hai */}
        <div style={{
          fontSize: '5rem',
          fontWeight: '700',
          color: count < 0 ? '#ef4444' : 'var(--primary-color)', // Dynamic color!
          marginBottom: '2rem',
          lineHeight: '1'
        }}>
          {count}
        </div>

        {/* Buttons Row — Teen buttons ek line mein */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>

          {/* Decrease Button: count se 1 ghata do */}
          <button
            className="btn btn-secondary"
            onClick={() => setCount(count - 1)}
            style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
          >
            <Minus size={18} /> Decrease
          </button>

          {/* Reset Button: count ko 0 pe wapas le aao */}
          <button
            className="btn btn-secondary"
            onClick={() => setCount(0)}
            style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
          >
            <RotateCcw size={18} /> Reset
          </button>

          {/* Increase Button: count mein 1 jodo */}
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

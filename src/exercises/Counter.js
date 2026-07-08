// ============================================================
// Exercise 3 — Counter with State & Events
// ============================================================
// Concepts: useState, Lazy Initial State, Event Handling, Functional Updates
//
// TODO: Build a counter with +, -, and Reset buttons.
//       Display the current count and a running total of all clicks.
// ============================================================

// TODO: Import useState from 'react'
// HINT: import { useState } from 'react';

function Counter() {
  // TODO 1: Create state variables
  //   - count (number), initialized to 0
  //   - totalClicks (number), initialized to 0 using lazy init
  // HINT: const [count, setCount] = useState(0);
  // HINT: Lazy init: useState(() => { console.log('init!'); return 0; })

  // TODO 2: Create event handler functions
  //   - handleIncrement: increases count and totalClicks by 1
  //   - handleDecrement: decreases count by 1 (min 0), totalClicks by 1
  //   - handleReset: resets both count and totalClicks to 0
  // HINT: Use functional update for safety: setCount(c => c + 1)
  // HINT: Math.max(0, c - 1) prevents negative values

  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <h2>Counter</h2>

      {/* TODO: Display the current count (large, bold font) */}
      {/* HINT: style={{ fontSize: '3rem', fontWeight: 'bold' }} */}

      {/* TODO: Add +, -, and Reset buttons */}
      {/* HINT: <button onClick={handleIncrement}>+</button> */}

      <hr style={{ margin: '1rem 0' }} />

      {/* TODO: Display "Total clicks: {totalClicks}" */}
    </div>
  );
}

export default Counter;

// ============================================================
// Exercise 3 — Counter with State & Events
// ============================================================
// Concepts: useState, Lazy Initial State, Event Handling, Functional Updates
//
// TODO: Build a counter with increment, decrement, and reset buttons.
//       Display the current count and a running total of all clicks.
// ============================================================

// TODO: Import useState from 'react'
// HINT: import { useState } from 'react';

function Counter() {
  // TODO 1: Create two state variables using useState:
  //   - count (number), initialized to 0
  //   - totalClicks (number) — use lazy initial state with a function
  // HINT: const [count, setCount] = useState(0);
  // HINT: Lazy init: useState(() => { console.log('init!'); return 0; })

  // TODO 2: Create event handler functions:
  //   - handleIncrement: increases count by 1, totalClicks by 1
  //   - handleDecrement: decreases count by 1, totalClicks by 1 (but not below 0)
  //   - handleReset: resets count to 0, totalClicks to 0
  // HINT: Use functional update: setCount(c => c + 1)
  // HINT: setTotalClicks(tc => tc + 1)

  // TODO 3: Pass event handlers to buttons using onClick

  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <h2>Counter</h2>

      {/* TODO: Display the current count in a large font */}
      {/* HINT: Use <p style={{ fontSize: '3rem', fontWeight: 'bold' }}> */}

      {/* TODO: Add increment (+) button */}
      {/* HINT: <button onClick={handleIncrement}>+</button> */}

      {/* TODO: Add decrement (-) button */}
      {/* TODO: Add reset button */}

      <hr style={{ margin: '1rem 0' }} />

      {/* TODO: Display "Total clicks: {totalClicks}" */}
    </div>
  );
}

export default Counter;

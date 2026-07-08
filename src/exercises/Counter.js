import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  const [totalClicks, setTotalClicks] = useState(() => {
    console.log('Initializing totalClicks...');
    return 0;
  });

  const handleIncrement = () => {
    setCount(c => c + 1);
    setTotalClicks(tc => tc + 1);
  };

  const handleDecrement = () => {
    setCount(c => Math.max(0, c - 1));
    setTotalClicks(tc => tc + 1);
  };

  const handleReset = () => {
    setCount(0);
    setTotalClicks(0);
  };

  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <h2>Counter</h2>
      <p style={{ fontSize: '3rem', fontWeight: 'bold' }}>{count}</p>
      <button onClick={handleIncrement}>+</button>
      <button onClick={handleDecrement}>-</button>
      <button onClick={handleReset}>Reset</button>
      <hr style={{ margin: '1rem 0' }} />
      <p>Total clicks: {totalClicks}</p>
    </div>
  );
}

export default Counter;

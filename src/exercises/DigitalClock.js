import { useState, useEffect, useRef } from 'react';

function DigitalClock() {
  const [time, setTime] = useState(new Date());
  const [isRunning, setIsRunning] = useState(true);
  const clockRef = useRef(null);

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, [isRunning]);

  useEffect(() => {
    if (clockRef.current) {
      clockRef.current.style.color = '#4f46e5';
    }
  }, []);

  const start = () => setIsRunning(true);
  const stop = () => setIsRunning(false);

  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <h2>Digital Clock</h2>
      <h1 ref={clockRef} style={{ fontSize: '3rem', fontFamily: 'monospace' }}>
        {time.toLocaleTimeString()}
      </h1>
      <button onClick={start} disabled={isRunning}>Start</button>
      <button onClick={stop} disabled={!isRunning}>Stop</button>
    </div>
  );
}

export default DigitalClock;

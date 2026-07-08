// ============================================================
// Exercise 5 — Digital Clock (useEffect & useRef)
// ============================================================
// Concepts: useEffect, Cleanup, Dependencies, useRef, DOM Refs
//
// TODO: Build a digital clock that:
//   - Shows the current time (HH:MM:SS), updating every second
//   - Has Start / Stop buttons
//   - Uses useRef to color the clock text after mount
// ============================================================

// TODO: Import useState, useEffect, useRef from 'react'

function DigitalClock() {
  // TODO 1: Create state for time (Date object) and isRunning (boolean)
  // HINT: const [time, setTime] = useState(new Date());
  // HINT: const [isRunning, setIsRunning] = useState(true);

  // TODO 2: Create a ref to attach to the clock <h1>
  // HINT: const clockRef = useRef(null);

  // TODO 3: useEffect to run an interval every 1 second
  //         - Only run if isRunning is true
  //         - Return a cleanup function that clears the interval
  // HINT: useEffect(() => {
  //         if (!isRunning) return;
  //         const id = setInterval(() => setTime(new Date()), 1000);
  //         return () => clearInterval(id);
  //       }, [isRunning]);

  // TODO 4: useEffect to set clock color via the ref after mount
  // HINT: useEffect(() => {
  //         if (clockRef.current) clockRef.current.style.color = '#4f46e5';
  //       }, []);

  // TODO 5: Create start / stop handler functions
  // HINT: const start = () => setIsRunning(true);
  // HINT: const stop = () => setIsRunning(false);

  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <h2>Digital Clock</h2>

      {/* TODO: Display time formatted as HH:MM:SS, attach the ref */}
      {/* HINT: <h1 ref={clockRef} style={{ fontSize: '3rem', fontFamily: 'monospace' }}> */}
      {/*         {time.toLocaleTimeString()} */}
      {/*       </h1> */}

      {/* TODO: Start / Stop buttons (disable based on isRunning) */}
      {/* HINT: <button onClick={start} disabled={isRunning}>Start</button> */}
      {/* HINT: <button onClick={stop} disabled={!isRunning}>Stop</button> */}
    </div>
  );
}

export default DigitalClock;

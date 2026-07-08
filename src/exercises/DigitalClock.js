// ============================================================
// Exercise 5 — Digital Clock (useEffect & useRef)
// ============================================================
// Concepts: useEffect, Cleanup, Dependencies, useRef, DOM Refs
//
// TODO: Build a digital clock that shows the current time (HH:MM:SS),
//       updates every second, and has Start / Stop buttons.
//       Bonus: Use a ref to manually style the clock DOM node.
// ============================================================

// TODO: Import useState, useEffect, useRef from 'react'

function DigitalClock() {
  // TODO 1: Create state for current time (Date object) and running status
  // HINT: const [time, setTime] = useState(new Date());
  // HINT: const [isRunning, setIsRunning] = useState(true);

  // TODO 2: Create a ref to attach to the clock <h1> element
  // HINT: const clockRef = useRef(null);

  // TODO 3: Use useEffect to set up an interval that updates time every 1 second
  //         - Only run the interval if isRunning is true
  //         - Return a cleanup function that clears the interval
  // HINT: useEffect(() => {
  //         if (!isRunning) return;
  //         const id = setInterval(() => setTime(new Date()), 1000);
  //         return () => clearInterval(id);
  //       }, [isRunning]);
  // HINT: Dependency array [isRunning] — the effect re-runs when isRunning changes

  // TODO 4: Use useEffect to set the clock's color via the DOM ref
  //         - When mounted, set clockRef.current.style.color = '#4f46e5'
  // HINT: useEffect(() => {
  //         if (clockRef.current) clockRef.current.style.color = '#4f46e5';
  //       }, []);
  // HINT: Empty dependency [] means it runs only once after mount

  // TODO 5: Create start/stop handler functions
  // HINT: const start = () => setIsRunning(true);
  // HINT: const stop = () => setIsRunning(false);

  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <h2>Digital Clock</h2>

      {/* TODO: Display time formatted as HH:MM:SS */}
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

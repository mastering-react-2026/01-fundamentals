// ============================================================
// Exercise 6 — Optimized Todo List
// ============================================================
// Concepts: React.memo, useCallback, List & Keys, Array State
//
// TODO: Build a todo list where users can add, toggle, and delete
//       items. Use React.memo to prevent unnecessary re-renders of
//       each todo item, and useCallback for stable handler references.
// ============================================================

// TODO: Import React, useState, useCallback from 'react'
// HINT: import React, { useState, useCallback } from 'react';

// ---------- ExpensiveItem ----------

// TODO: Wrap this component with React.memo
// HINT: const ExpensiveItem = React.memo(({ todo, onToggle, onDelete }) => { ... });

function ExpensiveItem({ todo, onToggle, onDelete }) {
  // (simulates a heavy render — leave this as-is)
  const start = performance.now();
  while (performance.now() - start < 2) { /* busy wait */ }

  return (
    <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      {/* TODO: Render checkbox (checked={todo.completed}), todo text, and delete X button */}
      {/* HINT: <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)} /> */}
      {/* HINT: <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>{todo.text}</span> */}
      {/* HINT: <button onClick={() => onDelete(todo.id)} style={{ background: '#ef4444' }}>X</button> */}
    </li>
  );
}

// ---------- OptimizedTodo ----------

function getDefaultTodos() {
  return [
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build a project', completed: false },
    { id: 3, text: 'Master interviews', completed: false },
  ];
}

function OptimizedTodo() {
  // TODO 1: Create todos state (use lazy init with getDefaultTodos) and input state
  // HINT: const [todos, setTodos] = useState(getDefaultTodos);
  // HINT: const [input, setInput] = useState('');

  // TODO 2: Create stable callbacks with useCallback
  //   - addTodo: adds new todo with unique id, resets input
  //   - toggleTodo: toggles todo.completed by id
  //   - deleteTodo: removes todo by id
  // HINT: const addTodo = useCallback(() => {
  //         if (!input.trim()) return;
  //         setTodos(prev => [...prev, { id: Date.now(), text: input, completed: false }]);
  //         setInput('');
  //       }, [input]);
  // HINT: const toggleTodo = useCallback((id) => {
  //         setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  //       }, []);
  // HINT: const deleteTodo = useCallback((id) => {
  //         setTodos(prev => prev.filter(t => t.id !== id));
  //       }, []);

  return (
    <div className="card">
      <h2>Optimized Todo List</h2>

      {/* TODO: Input field + Add button */}
      {/* HINT: <input value={input} onChange={e => setInput(e.target.value)} */}
      {/*        onKeyDown={e => e.key === 'Enter' && addTodo()} /> */}
      {/* HINT: <button onClick={addTodo}>Add</button> */}

      {/* TODO: Show count of remaining items */}
      {/* HINT: <p>{todos.filter(t => !t.completed).length} remaining</p> */}

      {/* TODO: Render the list — map todos to ExpensiveItem with unique key */}
      {/* HINT: {todos.map(todo => <ExpensiveItem key={todo.id} todo={todo} onToggle={toggleTodo} onDelete={deleteTodo} />)} */}
    </div>
  );
}

export default OptimizedTodo;

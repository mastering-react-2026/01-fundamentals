// ============================================================
// Exercise 6 — Optimized Todo List
// ============================================================
// Concepts: React.memo, useCallback, List & Keys, Array State
//
// TODO: Build a todo list where:
//   - Users can add and delete todos
//   - Each todo toggles completion
//   - ExpensiveItem uses React.memo to avoid unnecessary re-renders
//   - useCallback prevents recreating toggle/delete functions
// ============================================================

// TODO: Import useState, useCallback from 'react'
// HINT: import React, { useState, useCallback } from 'react';

// ---------- ExpensiveItem (memoized) ----------
// TODO: Wrap this component with React.memo so it only re-renders
//       when its props actually change
// HINT: const ExpensiveItem = React.memo(({ todo, onToggle, onDelete }) => { ... });

function ExpensiveItem({ todo, onToggle, onDelete }) {
  // Simulate expensive rendering
  const start = performance.now();
  while (performance.now() - start < 2) { /* busy wait */ }

  // TODO: Render:
  //   - A checkbox that shows todo.completed status and calls onToggle
  //   - The todo text (with line-through style if completed)
  //   - A delete "X" button
  // HINT: <li style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
  //         <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)} />
  //         {todo.text}
  //         <button onClick={() => onDelete(todo.id)} style={{ marginLeft: 8, background: '#ef4444' }}>X</button>
  //       </li>

  return (
    <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      {/*
        TODO: Render checkbox, text, and delete button
      */}
    </li>
  );
}

// Wrap with React.memo
// const ExpensiveItem = React.memo(ExpensiveItem);

// ---------- OptimizedTodo ----------
function getDefaultTodos() {
  return [
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build a project', completed: false },
    { id: 3, text: 'Master interviews', completed: false },
  ];
}

function OptimizedTodo() {
  // TODO 1: Create state for todos array (use lazy init with getDefaultTodos)
  // HINT: const [todos, setTodos] = useState(getDefaultTodos);

  // TODO 2: Create a new todo input state
  // HINT: const [input, setInput] = useState('');

  // TODO 3: Create stable callbacks using useCallback:
  //   - addTodo: adds a new todo with a unique id and the input text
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

      {/* TODO: Input + Add button */}
      {/* HINT: <input value={input} onChange={e => setInput(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && addTodo()} /> */}
      {/* HINT: <button onClick={addTodo}>Add</button> */}

      {/* TODO: Render todo count */}
      {/* HINT: <p>{todos.filter(t => !t.completed).length} remaining</p> */}

      {/* TODO: Map todos to ExpensiveItem components */}
      {/* HINT: Use todos.map with a unique `key` prop (use todo.id) */}
      {/* HINT: <ul style={{ listStyle: 'none', padding: 0 }}>
               {todos.map(todo => (
                 <ExpensiveItem key={todo.id} todo={todo} onToggle={toggleTodo} onDelete={deleteTodo} />
               ))}
             </ul> */}
    </div>
  );
}

export default OptimizedTodo;

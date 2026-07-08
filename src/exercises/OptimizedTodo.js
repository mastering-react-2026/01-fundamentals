import React, { useState, useCallback } from 'react';

const ExpensiveItem = React.memo(({ todo, onToggle, onDelete }) => {
  const start = performance.now();
  while (performance.now() - start < 2) { /* busy wait */ }

  return (
    <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)} />
      <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
        {todo.text}
      </span>
      <button onClick={() => onDelete(todo.id)} style={{ background: '#ef4444', color: '#fff', border: 'none', borderRadius: 4, padding: '0.25rem 0.5rem', cursor: 'pointer' }}>X</button>
    </li>
  );
});

function getDefaultTodos() {
  return [
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build a project', completed: false },
    { id: 3, text: 'Master interviews', completed: false },
  ];
}

function OptimizedTodo() {
  const [todos, setTodos] = useState(getDefaultTodos);
  const [input, setInput] = useState('');

  const addTodo = useCallback(() => {
    if (!input.trim()) return;
    setTodos(prev => [...prev, { id: Date.now(), text: input, completed: false }]);
    setInput('');
  }, [input]);

  const toggleTodo = useCallback((id) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }, []);

  const deleteTodo = useCallback((id) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  }, []);

  return (
    <div className="card">
      <h2>Optimized Todo List</h2>
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && addTodo()}
        placeholder="Add a new todo..."
      />
      <button onClick={addTodo}>Add</button>
      <p>{todos.filter(t => !t.completed).length} remaining</p>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map(todo => (
          <ExpensiveItem key={todo.id} todo={todo} onToggle={toggleTodo} onDelete={deleteTodo} />
        ))}
      </ul>
    </div>
  );
}

export default OptimizedTodo;

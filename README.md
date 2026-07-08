# 01 — React Fundamentals

## Learning Objectives

By the end of this section, you will be able to:

- Create functional React components and render JSX
- Pass and destructure props to make reusable components
- Manage component state with `useState` (including lazy initialization)
- Handle user events (clicks, form input, key presses)
- Build controlled forms with multiple fields
- Run side effects with `useEffect` and clean them up
- Access DOM nodes directly with `useRef`
- Optimize re-renders with `React.memo` and `useCallback`
- Render lists with keys

## Concepts Covered

- Components & JSX
- Props & children
- State (useState) & lazy init
- Event handling (onClick, onChange, onSubmit)
- Controlled form inputs
- Side effects (useEffect) & cleanup
- Refs (useRef)
- Memoization (React.memo, useCallback)
- List rendering & keys

---

## Exercises

---

### Exercise 1 — Hello JSX

**Goal:** Create your first React component and write JSX.

#### Tasks

1. Return a single `<div>` (the "card") containing all content
2. Add an `<h1>` with your name
3. Add a `<p>` with a short bio about yourself
4. Add a `<h3>` "Skills" heading
5. Add a `<ul>` with 3 `<li>` listing your top skills
6. Add a `<p>` that says `Year: 2026` using a JS expression

#### Reference

```jsx
function MyComponent() {
  return (
    <div>
      <h1>Your Name</h1>
      <p>Your bio here</p>
    </div>
  );
}
```

JS expressions go inside curly braces:

```jsx
<p>Year: {new Date().getFullYear()}</p>
```

#### Tips

- ✅ Do wrap multiple elements in a single parent (`<div>` or `<> </>`)
- ❌ Don't return two sibling elements without a wrapper
- ✅ Do use `className` instead of `class` in JSX
- ❌ Don't forget that self-closing tags need `/>` — e.g. `<br />`

---

### Exercise 2 — Profile Card

**Goal:** Build a reusable card component that accepts props and renders children.

#### Tasks

1. Accept `name`, `role`, `avatar` as destructured props (with defaults)
2. Render avatar as an `<img>` (round, 200px)
3. Render name in `<h2>` and role in `<p>` (gray, italic)
4. Render a `<hr />` separator
5. Render `children` in a div below the separator

#### Reference

```jsx
function ProfileCard({ name = 'Guest', role = 'User', avatar, children }) {
  return (
    <div className="card">
      <img src={avatar} alt={name} style={{ borderRadius: '50%', width: 200 }} />
      <h2>{name}</h2>
      <p style={{ color: '#666', fontStyle: 'italic' }}>{role}</p>
      <hr />
      <div style={{ marginTop: '1rem' }}>{children}</div>
    </div>
  );
}
```

#### Tips

- ✅ Do destructure props in the function signature for cleaner code
- ✅ Do provide default values for optional props
- ❌ Don't mutate props — they are read-only
- ✅ Do use `children` to compose content between opening/closing tags
- ❌ Don't forget that `children` is an array when multiple elements are passed

#### Dos & Don'ts

| ✅ Do | ❌ Don't |
|-------|---------|
| Destructure props in parameters | Access `props.name` — verbose |
| Provide default prop values | Assume all props will be passed |
| Use `children` for composition | Put everything in a single prop |

---

### Exercise 3 — Counter

**Goal:** Build an interactive counter and learn state + events.

#### Tasks

1. Create a `count` state initialized to 0
2. Create a `totalClicks` state using **lazy initialization**
3. Implement `handleIncrement`, `handleDecrement`, `handleReset`
4. Display count (large, bold) and total clicks text
5. Use **functional updates** in all setState calls

#### Reference

```jsx
// Lazy initialization — function runs once on mount
const [count, setCount] = useState(() => {
  console.log('Initializing count...');
  return 0;
});

// Functional update — safe when new state depends on old
const handleIncrement = () => {
  setCount(c => c + 1);
  setTotalClicks(tc => tc + 1);
};
```

#### Tips

- ✅ Do use **functional updates** (`c => c + 1`) when new state depends on previous state
- ❌ Don't call `setCount(count + 1)` in a loop — it will use stale values
- ✅ Do use **lazy initialization** for expensive initial state computations
- ❌ Don't mutate state directly — always use the setter function

---

### Exercise 4 — Feedback Form

**Goal:** Build a controlled form with multiple input types and a live preview.

#### Tasks

1. Create a single state object `{ name, rating, message }`
2. Build a **generic onChange handler** using `e.target.name`
3. Create a `<form>` with `onSubmit` that prevents default and alerts data
4. Include: text input, dropdown (1-5), textarea
5. Show a live preview below the form

#### Reference

```jsx
const [form, setForm] = useState({ name: '', rating: '5', message: '' });

// Generic handler — works for any input with a `name` attribute
const handleChange = (e) => {
  const { name, value } = e.target;
  setForm(prev => ({ ...prev, [name]: value }));
};

// onSubmit handler
const handleSubmit = (e) => {
  e.preventDefault();
  alert(JSON.stringify(form));
};
```

#### Tips

- ✅ Do use a **single state object** for related form fields
- ✅ Do use **computed property names** (`[name]: value`) for generic handlers
- ✅ Do use `e.preventDefault()` on form submissions
- ❌ Don't forget to set `name` attribute on every input — it's what makes the generic handler work
- ❌ Don't use separate `useState` calls for each form field (use one object instead)

---

### Exercise 5 — Digital Clock

**Goal:** Build a live clock using `useEffect` and `useRef`.

#### Tasks

1. Create state for `time` (Date) and `isRunning` (boolean)
2. Set up an interval inside `useEffect` that updates time every second
3. Return a **cleanup function** that clears the interval
4. Use `useRef` to access the clock `<h1>` and style it after mount
5. Add Start/Stop buttons (disable based on `isRunning`)

#### Reference

```jsx
const [time, setTime] = useState(new Date());
const [isRunning, setIsRunning] = useState(true);
const clockRef = useRef(null);

// Effect with cleanup
useEffect(() => {
  if (!isRunning) return;
  const id = setInterval(() => setTime(new Date()), 1000);
  return () => clearInterval(id);   // <-- cleanup!
}, [isRunning]);                    // <-- re-run when isRunning changes

// DOM ref — runs once after mount
useEffect(() => {
  if (clockRef.current) {
    clockRef.current.style.color = '#4f46e5';
  }
}, []);
```

#### Tips

- ✅ Do always **clean up** intervals, subscriptions, and event listeners in useEffect
- ✅ Do think about the **dependency array** — only include values that the effect uses
- ❌ Don't set an empty dependency array `[]` if your effect uses a prop or state value
- ✅ Do use `useRef` for direct DOM access (but prefer state-driven styling when possible)
- ❌ Don't overuse refs — they're for imperative escapes, not for reactive UI

---

### Exercise 6 — Optimized Todo List

**Goal:** Build a todo list and optimize re-renders with `React.memo` and `useCallback`.

#### Tasks

1. Create `todos` state (array of `{ id, text, completed }`) with lazy init
2. Create `input` state for the new todo text
3. Wrap `ExpensiveItem` with `React.memo` to prevent unnecessary re-renders
4. Use `useCallback` to create stable `addTodo`, `toggleTodo`, `deleteTodo` functions
5. Render the list with unique `key` props using `todo.id`

#### Reference

```jsx
// React.memo — only re-renders when props actually change
const ExpensiveItem = React.memo(({ todo, onToggle, onDelete }) => {
  return (
    <li>
      <input type="checkbox" checked={todo.completed}
        onChange={() => onToggle(todo.id)} />
      <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
        {todo.text}
      </span>
      <button onClick={() => onDelete(todo.id)}>X</button>
    </li>
  );
});

// useCallback — stable function reference, doesn't recreate every render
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
```

#### Tips

- ✅ Do use `React.memo` for components that render expensive content or re-render often
- ✅ Do use `useCallback` when passing functions to memoized children
- ✅ Do use **stable IDs** (like database IDs or `Date.now()`) for list keys
- ❌ Don't use array index as a `key` if the list can change order or length
- ❌ Don't wrap **every** function in `useCallback` — only when needed for optimization
- ❌ Don't forget to list dependencies in `useCallback`'s dependency array

#### Dos & Don'ts

| ✅ Do | ❌ Don't |
|-------|---------|
| Use `React.memo` on expensive leaf components | Memoize every component |
| Use `useCallback` when passing fns to memoized children | Wrap all handlers in useCallback by default |
| Use stable, unique keys (id, uuid) | Use array index as key |
| Derive state from existing state with functional updates | Mutate state directly |

---

## Quick Reference

### Hooks

```jsx
import { useState, useEffect, useCallback, useRef } from 'react';

// useState
const [state, setState] = useState(initialValue);
const [state, setState] = useState(() => expensiveComputation());

// useEffect
useEffect(() => {
  // side effect
  return () => { /* cleanup */ };
}, [dependencies]);

// useRef
const myRef = useRef(null);
// Attach: <div ref={myRef}>
// Access: myRef.current

// useCallback
const handler = useCallback(() => {
  // logic
}, [dependencies]);
```

### JSX Syntax

```jsx
// Expressions
<p>{variable}</p>
<p>{condition ? 'true' : 'false'}</p>

// Attributes (camelCase)
<div className="container" onClick={handleClick} style={{ color: 'red' }}>

// Conditionals
{isLoggedIn && <p>Welcome!</p>}
{isAdmin ? <AdminPanel /> : <UserPanel />}

// Lists
{items.map(item => <li key={item.id}>{item.name}</li>)}
```

---

## How to Run

```bash
# Install dependencies (first time only)
npm install

# Start development server
npm start

# The app opens at http://localhost:3000
```

To switch exercises, edit `src/App.jsx`:
- Uncomment the import for the exercise you want to work on
- Comment out all others
- Change the return statement to render that component

---

Happy coding! Remember — type everything yourself. The TODOs guide you, but the learning happens when you write each line.

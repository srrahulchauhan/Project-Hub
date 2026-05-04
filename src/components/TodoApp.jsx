// =============================================
// TodoApp.jsx — Mini Todo List Application
// =============================================
// Yeh component ek simple todo list hai.
// Features:
//   ✅ Naya task add karo (input + button)
//   ✅ Task complete karo (checkbox click)
//   ✅ Task delete karo (trash icon)
// State management: React useState hook se

import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // Dashboard pe wapas jaane ke liye
import { ArrowLeft, Trash2, Plus } from 'lucide-react'; // Icons

const TodoApp = () => {
  // todos: Array of objects, har todo mein {id, text, completed} hota hai
  // Initial value empty array hai (koi task nahi)
  const [todos, setTodos] = useState([]);

  // input: Text field ki value store karta hai (controlled input)
  const [input, setInput] = useState('');

  // -----------------------------------------------
  // addTodo: Naya task add karne ka function
  // e.preventDefault() → form submit se page reload rokna
  // -----------------------------------------------
  const addTodo = (e) => {
    e.preventDefault(); // Browser ka default form submit behavior rok do

    // Agar input sirf spaces nahi hai toh hi add karo
    if (input.trim() !== '') {
      setTodos([
        ...todos,          // Purane saare todos copy karo (spread operator)
        {
          id: Date.now(), // Unique ID ke liye current timestamp use kar rahe hain
          text: input,    // User ne jo type kiya
          completed: false // Naya task by default incomplete hota hai
        }
      ]);
      setInput(''); // Input field clear karo
    }
  };

  // -----------------------------------------------
  // toggleComplete: Checkbox click pe task ka status toggle karta hai
  // id → kaun sa todo complete/incomplete karna hai
  // -----------------------------------------------
  const toggleComplete = (id) => {
    setTodos(todos.map(todo =>
      // Agar ye wohi todo hai → completed ka opposite value set karo
      // Nahi toh usse as-is chhod do
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // -----------------------------------------------
  // deleteTodo: Todo ko list se hatata hai
  // filter() → sirf woh todos rakhta hai jinka id match nahi karta
  // -----------------------------------------------
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div>
      {/* Page Header — Back button aur title */}
      <div className="page-header">
        <Link to="/" className="btn-back">
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
        <h2>Todo App</h2>
      </div>

      {/* App Wrapper — Todo form aur list ka container */}
      <div className="app-wrapper">

        {/* Form — Input field + Add button */}
        {/* onSubmit → Enter dabane ya button click karne pe addTodo function call hoga */}
        <form onSubmit={addTodo} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <input
            type="text"
            className="input-field"
            style={{ marginBottom: 0 }}
            placeholder="Add a new task..."
            value={input}                          // Controlled input — state se value aati hai
            onChange={(e) => setInput(e.target.value)} // Har keystroke pe state update
          />
          <button type="submit" className="btn" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Plus size={16} /> Add
          </button>
        </form>

        {/* Conditional Rendering:
            - Agar koi todo nahi → "No tasks yet" message dikhao
            - Agar todos hain → list dikhao */}
        {todos.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-light)', padding: '20px 0' }}>
            No tasks yet. Add one above!
          </p>
        ) : (
          <ul style={{ listStyle: 'none' }}>
            {todos.map(todo => (
              <li
                key={todo.id}  // React ke liye unique key
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px',
                  borderBottom: '1px solid var(--border-color)',
                  // Completed task ka background change ho jaata hai
                  backgroundColor: todo.completed ? '#f1f5f9' : 'transparent'
                }}
              >
                {/* Left side: Checkbox + Task text */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <input
                    type="checkbox"
                    checked={todo.completed}              // Checkbox ki state todo.completed se aati hai
                    onChange={() => toggleComplete(todo.id)} // Click pe toggle
                    style={{ cursor: 'pointer', width: '18px', height: '18px' }}
                  />
                  <span style={{
                    // Completed task → text pe line-through aata hai
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    color: todo.completed ? 'var(--text-light)' : 'var(--text-color)'
                  }}>
                    {todo.text}
                  </span>
                </div>

                {/* Right side: Delete button */}
                <button
                  onClick={() => deleteTodo(todo.id)} // Click pe us todo ko delete karo
                  style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}
                >
                  <Trash2 size={18} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default TodoApp;

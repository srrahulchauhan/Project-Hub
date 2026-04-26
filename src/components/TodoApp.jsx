import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Trash2, Plus } from 'lucide-react';

const TodoApp = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  const addTodo = (e) => {
    e.preventDefault();
    if (input.trim() !== '') {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
      setInput('');
    }
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div>
      <div className="page-header">
        <Link to="/" className="btn-back">
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
        <h2>Todo App</h2>
      </div>

      <div className="app-wrapper">
        <form onSubmit={addTodo} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <input 
            type="text" 
            className="input-field" 
            style={{ marginBottom: 0 }}
            placeholder="Add a new task..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="btn" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Plus size={16} /> Add
          </button>
        </form>

        {todos.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-light)', padding: '20px 0' }}>
            No tasks yet. Add one above!
          </p>
        ) : (
          <ul style={{ listStyle: 'none' }}>
            {todos.map(todo => (
              <li 
                key={todo.id}
                style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  padding: '12px',
                  borderBottom: '1px solid var(--border-color)',
                  backgroundColor: todo.completed ? '#f1f5f9' : 'transparent'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <input 
                    type="checkbox" 
                    checked={todo.completed}
                    onChange={() => toggleComplete(todo.id)}
                    style={{ cursor: 'pointer', width: '18px', height: '18px' }}
                  />
                  <span style={{ 
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    color: todo.completed ? 'var(--text-light)' : 'var(--text-color)'
                  }}>
                    {todo.text}
                  </span>
                </div>
                <button 
                  onClick={() => deleteTodo(todo.id)}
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

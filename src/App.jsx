import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import TodoApp from './components/TodoApp';
import CounterApp from './components/CounterApp';
import WeatherApp from './components/WeatherApp';
import Calculator from './components/Calculator';
import QuizApp from './components/QuizApp';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/todo" element={<TodoApp />} />
            <Route path="/counter" element={<CounterApp />} />
            <Route path="/weather" element={<WeatherApp />} />
            <Route path="/calculator" element={<Calculator />} />
            <Route path="/quiz" element={<QuizApp />} />
            
            {/* Placeholder routes for navbar links */}
            <Route path="/projects" element={<Dashboard />} />
            <Route path="/add" element={<div className="dashboard-header"><h2>Add Project (Coming Soon)</h2></div>} />
            <Route path="/about" element={<div className="dashboard-header"><h2>About (Coming Soon)</h2></div>} />
            <Route path="/contact" element={<div className="dashboard-header"><h2>Contact (Coming Soon)</h2></div>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

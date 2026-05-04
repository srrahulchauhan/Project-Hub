// =============================================
// App.jsx — Root Component (Entry Point of UI)
// =============================================
// Yeh file poore app ka main structure define karti hai.
// React Router yahan setup hota hai aur saare pages/routes yahan milte hain.

import React from 'react';

// BrowserRouter  → browser ke URL ko manage karta hai (back/forward button)
// Routes        → Route ka container, sirf matching route render karta hai
// Route         → Ek URL path ko ek component se connect karta hai
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Saare components import kar rahe hain
import Navbar from './components/Navbar';       // Top navigation bar
import Dashboard from './components/Dashboard'; // Home page — project cards
import TodoApp from './components/TodoApp';     // Mini Todo app
import CounterApp from './components/CounterApp'; // Counter app
import WeatherApp from './components/WeatherApp'; // Weather app
import Calculator from './components/Calculator'; // Calculator
import QuizApp from './components/QuizApp';     // Quiz app

function App() {
  return (
    // Router: Poore app ko wrap karta hai taaki URL-based navigation kaam kare
    <Router>
      <div className="app-container">

        {/* Navbar har page pe dikh'ta hai — isliye Router ke andar but Routes ke bahar hai */}
        <Navbar />

        {/* main-content: actual page content yahan render hota hai */}
        <main className="main-content">
          <Routes>
            {/* "/" → Home page — Dashboard component dikhayega */}
            <Route path="/" element={<Dashboard />} />

            {/* Mini App Routes — har path ek alag mini app dikhata hai */}
            <Route path="/todo"       element={<TodoApp />} />
            <Route path="/counter"    element={<CounterApp />} />
            <Route path="/weather"    element={<WeatherApp />} />
            <Route path="/calculator" element={<Calculator />} />
            <Route path="/quiz"       element={<QuizApp />} />

            {/* Placeholder Routes — navbar ke links ke liye (abhi kaam nahi karte) */}
            <Route path="/projects" element={<Dashboard />} />
            <Route path="/add"      element={<div className="dashboard-header"><h2>Add Project (Coming Soon)</h2></div>} />
            <Route path="/about"    element={<div className="dashboard-header"><h2>About (Coming Soon)</h2></div>} />
            <Route path="/contact"  element={<div className="dashboard-header"><h2>Contact (Coming Soon)</h2></div>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App; // App component ko export karo taaki main.jsx use kar sake

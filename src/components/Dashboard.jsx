// =============================================
// Dashboard.jsx — Home Page / Main Dashboard
// =============================================
// Yeh component home page dikhata hai.
// Saare 5 mini projects ke cards grid mein display hote hain.
// Har card pe ek "Open Project" button hota hai jo us project pe le jaata hai.

import React from 'react';
import { Link } from 'react-router-dom'; // Page navigate karne ke liye

// Lucide React se har project ke liye alag icon import kar rahe hain
import { CheckSquare, Hash, Cloud, Calculator as CalcIcon, HelpCircle } from 'lucide-react';

// -----------------------------------------------
// projects Array: Saare mini projects ka data
// Yahan se Dashboard dynamically cards banata hai.
// Naya project add karna ho toh bas yahan ek object add karo!
// -----------------------------------------------
const projects = [
  {
    id: 'todo',                // CSS class ke liye unique ID (pic-todo, pic-counter etc.)
    title: 'Todo App',
    description: 'A simple application to manage your daily tasks. Keep track of what you need to do.',
    path: '/todo',             // Kahan navigate karega "Open Project" button
    icon: <CheckSquare size={24} />
  },
  {
    id: 'counter',
    title: 'Counter App',
    description: 'A basic counter utility to increment, decrement, and reset numeric values.',
    path: '/counter',
    icon: <Hash size={24} />
  },
  {
    id: 'weather',
    title: 'Weather App',
    description: 'Check the current weather and temperature using a free public API.',
    path: '/weather',
    icon: <Cloud size={24} />
  },
  {
    id: 'calculator',
    title: 'Calculator',
    description: 'Perform basic arithmetic operations like addition, subtraction, multiplication, and division.',
    path: '/calculator',
    icon: <CalcIcon size={24} />  // "Calculator" naam se import kiya tha, isliye alias CalcIcon use kiya
  },
  {
    id: 'quiz',
    title: 'Quiz App',
    description: 'Test your knowledge with a short interactive quiz featuring multiple-choice questions.',
    path: '/quiz',
    icon: <HelpCircle size={24} />
  }
];

const Dashboard = () => {
  return (
    <div>
      {/* Dashboard Header Section — Page ka title aur subtitle */}
      <div className="dashboard-header">
        <h1>Project Dashboard</h1>
        <p>Welcome! Select a mini-project below to get started.</p>
      </div>

      {/* Projects Grid — CSS Grid se saare cards display hote hain */}
      <div className="projects-grid">

        {/* projects array ko loop karke har project ke liye ek card banana */}
        {projects.map(project => (
          <div className="project-card" key={project.id}>  {/* key prop → React performance ke liye */}

            {/* pic-{id} class → har card ko alag background color deta hai (CSS mein defined) */}
            <div className={`project-pic pic-${project.id}`}>
              {project.icon}  {/* Lucide icon */}
            </div>

            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>

            {/* Link → Click karne pe us project ke page pe navigate karega */}
            <Link to={project.path} className="btn-open">
              Open Project
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;

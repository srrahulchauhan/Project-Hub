import React from 'react';
import { Link } from 'react-router-dom';
import { CheckSquare, Hash, Cloud, Calculator as CalcIcon, HelpCircle } from 'lucide-react';

const projects = [
  {
    id: 'todo',
    title: 'Todo App',
    description: 'A simple application to manage your daily tasks. Keep track of what you need to do.',
    path: '/todo',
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
    icon: <CalcIcon size={24} />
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
      <div className="dashboard-header">
        <h1>Project Dashboard</h1>
        <p>Welcome! Select a mini-project below to get started.</p>
      </div>
      
      <div className="projects-grid">
        {projects.map(project => (
          <div className="project-card" key={project.id}>
            <div className={`project-pic pic-${project.id}`}>
              {project.icon}
            </div>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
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

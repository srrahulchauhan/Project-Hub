import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';

const quizQuestions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyper Transfer Markup Language",
      "Home Tool Markup Language"
    ],
    answer: 0
  },
  {
    question: "Which of the following is a React hook?",
    options: ["useFunction", "useEffect", "useComponent", "useReact"],
    answer: 1
  },
  {
    question: "What is CSS used for?",
    options: ["Database management", "Server-side logic", "Styling web pages", "Creating APIs"],
    answer: 2
  }
];

const QuizApp = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleAnswer = (optionIndex) => {
    if (isAnswered) return;
    
    setSelectedOption(optionIndex);
    setIsAnswered(true);

    if (optionIndex === quizQuestions[currentQuestion].answer) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion + 1 < quizQuestions.length) {
        setCurrentQuestion(currentQuestion + 1);
        setIsAnswered(false);
        setSelectedOption(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  return (
    <div>
      <div className="page-header">
        <Link to="/" className="btn-back">
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
        <h2>Quiz App</h2>
      </div>

      <div className="app-wrapper">
        {showResult ? (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <div style={{ marginBottom: '2rem' }}>
              {score === quizQuestions.length ? (
                <CheckCircle2 size={64} color="#22c55e" style={{ margin: '0 auto' }} />
              ) : (
                <CheckCircle2 size={64} color="var(--primary-color)" style={{ margin: '0 auto' }} />
              )}
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Quiz Completed!</h3>
            <p style={{ fontSize: '1.25rem', marginBottom: '2rem' }}>
              Your score: <strong>{score}</strong> out of <strong>{quizQuestions.length}</strong>
            </p>
            <button className="btn" onClick={restartQuiz} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <RotateCcw size={18} /> Restart Quiz
            </button>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--text-light)' }}>
              <span>Question {currentQuestion + 1} of {quizQuestions.length}</span>
              <span>Score: {score}</span>
            </div>
            
            <h3 style={{ fontSize: '1.25rem', marginBottom: '2rem', lineHeight: '1.4' }}>
              {quizQuestions[currentQuestion].question}
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {quizQuestions[currentQuestion].options.map((option, index) => {
                let btnStyle = {
                  width: '100%',
                  textAlign: 'left',
                  padding: '1rem',
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px',
                  backgroundColor: 'white',
                  cursor: isAnswered ? 'default' : 'pointer',
                  fontSize: '1rem',
                  transition: 'all 0.2s',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                };

                let icon = null;

                if (isAnswered) {
                  if (index === quizQuestions[currentQuestion].answer) {
                    btnStyle.backgroundColor = '#dcfce7';
                    btnStyle.borderColor = '#86efac';
                    btnStyle.color = '#166534';
                    icon = <CheckCircle2 size={20} color="#16a34a" />;
                  } else if (index === selectedOption) {
                    btnStyle.backgroundColor = '#fee2e2';
                    btnStyle.borderColor = '#fca5a5';
                    btnStyle.color = '#991b1b';
                    icon = <XCircle size={20} color="#dc2626" />;
                  }
                }

                return (
                  <button 
                    key={index} 
                    style={btnStyle}
                    onClick={() => handleAnswer(index)}
                    disabled={isAnswered}
                    onMouseOver={(e) => {
                      if (!isAnswered) {
                        e.currentTarget.style.borderColor = 'var(--primary-color)';
                        e.currentTarget.style.backgroundColor = '#f0f9ff';
                      }
                    }}
                    onMouseOut={(e) => {
                      if (!isAnswered) {
                        e.currentTarget.style.borderColor = 'var(--border-color)';
                        e.currentTarget.style.backgroundColor = 'white';
                      }
                    }}
                  >
                    {option}
                    {icon}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizApp;

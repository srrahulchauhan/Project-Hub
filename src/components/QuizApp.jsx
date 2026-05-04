// =============================================
// QuizApp.jsx — Multiple Choice Quiz Application
// =============================================
// Yeh component ek interactive quiz hai.
// Features:
//   ❓ Multiple choice questions
//   ✅ Correct answer green mein highlight
//   ❌ Wrong answer red mein highlight
//   ⏱️ 1.5 second ke baad automatically next question
//   🏆 Quiz khatam hone pe score dikhata hai
//   🔄 Restart button se quiz dobara shuru

import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Icons:
// CheckCircle2 → Correct answer icon aur completion icon
// XCircle      → Wrong answer icon
// RotateCcw    → Restart button icon
import { ArrowLeft, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';

// -----------------------------------------------
// quizQuestions: Saare questions, options aur answers ka data
// answer: 0-indexed number — kaun sa option correct hai
// Example: answer: 1 → options[1] correct hai
// -----------------------------------------------
const quizQuestions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",  // index 0 — CORRECT (answer: 0)
      "High Tech Modern Language",
      "Hyper Transfer Markup Language",
      "Home Tool Markup Language"
    ],
    answer: 0
  },
  {
    question: "Which of the following is a React hook?",
    options: ["useFunction", "useEffect", "useComponent", "useReact"],
    answer: 1  // "useEffect" correct hai
  },
  {
    question: "What is CSS used for?",
    options: ["Database management", "Server-side logic", "Styling web pages", "Creating APIs"],
    answer: 2  // "Styling web pages" correct hai
  }
];

const QuizApp = () => {
  // currentQuestion: Abhi kaunsa question show ho raha hai (index)
  const [currentQuestion, setCurrentQuestion] = useState(0);

  // score: Kitne sahi jawab diye hain
  const [score, setScore] = useState(0);

  // showResult: true hone par quiz ka result screen dikhta hai
  const [showResult, setShowResult] = useState(false);

  // selectedOption: User ne kaunsa option choose kiya (index)
  const [selectedOption, setSelectedOption] = useState(null);

  // isAnswered: User ne jawab de diya hai ya nahi — double click rokta hai
  const [isAnswered, setIsAnswered] = useState(false);

  // -----------------------------------------------
  // handleAnswer: Jab user koi option click kare
  // optionIndex → user ne kaunsa option choose kiya
  // -----------------------------------------------
  const handleAnswer = (optionIndex) => {
    // Agar already jawab de diya hai toh kuch mat karo (double click prevent)
    if (isAnswered) return;

    setSelectedOption(optionIndex); // Kaunsa option select kiya — store karo
    setIsAnswered(true);            // Mark karo ke jawab de diya

    // Agar sahi jawab diya toh score +1
    if (optionIndex === quizQuestions[currentQuestion].answer) {
      setScore(score + 1);
    }

    // 1.5 seconds baad next question pe jaao ya result dikhao
    setTimeout(() => {
      if (currentQuestion + 1 < quizQuestions.length) {
        // Aur questions baaki hain → next question pe jaao
        setCurrentQuestion(currentQuestion + 1);
        setIsAnswered(false);      // Next question ke liye reset
        setSelectedOption(null);   // Selection clear karo
      } else {
        // Saare questions khatam → result screen dikhao
        setShowResult(true);
      }
    }, 1500); // 1500ms = 1.5 seconds
  };

  // -----------------------------------------------
  // restartQuiz: Quiz dobara shuru karne ke liye
  // Saari states initial value pe wapas
  // -----------------------------------------------
  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <Link to="/" className="btn-back">
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
        <h2>Quiz App</h2>
      </div>

      <div className="app-wrapper">
        {/* Conditional Rendering:
            - showResult === true → Result screen dikhao
            - showResult === false → Questions dikhao */}
        {showResult ? (
          // ===== RESULT SCREEN =====
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <div style={{ marginBottom: '2rem' }}>
              {/* Perfect score → bright green icon, nahi toh blue */}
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
            {/* Restart button — restartQuiz() call karta hai */}
            <button className="btn" onClick={restartQuiz} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <RotateCcw size={18} /> Restart Quiz
            </button>
          </div>
        ) : (
          // ===== QUESTION SCREEN =====
          <div>
            {/* Progress indicator — Question X of Y + current score */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--text-light)' }}>
              <span>Question {currentQuestion + 1} of {quizQuestions.length}</span>
              <span>Score: {score}</span>
            </div>

            {/* Current Question Text */}
            <h3 style={{ fontSize: '1.25rem', marginBottom: '2rem', lineHeight: '1.4' }}>
              {quizQuestions[currentQuestion].question}
            </h3>

            {/* Options Buttons — map se saare options render */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {quizQuestions[currentQuestion].options.map((option, index) => {
                // Har option button ka default style
                let btnStyle = {
                  width: '100%',
                  textAlign: 'left',
                  padding: '1rem',
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px',
                  backgroundColor: 'white',
                  cursor: isAnswered ? 'default' : 'pointer', // Answer dene ke baad cursor normal
                  fontSize: '1rem',
                  transition: 'all 0.2s',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                };

                let icon = null; // Button ke right side icon (check/cross)

                // Jawab de diya gaya hai toh buttons color change karein
                if (isAnswered) {
                  if (index === quizQuestions[currentQuestion].answer) {
                    // Correct answer → green background + check icon
                    btnStyle.backgroundColor = '#dcfce7';
                    btnStyle.borderColor = '#86efac';
                    btnStyle.color = '#166534';
                    icon = <CheckCircle2 size={20} color="#16a34a" />;
                  } else if (index === selectedOption) {
                    // Wrong selected option → red background + X icon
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
                    onClick={() => handleAnswer(index)} // User ne is option pe click kiya
                    disabled={isAnswered}               // Jawab ke baad disable hota hai
                    // Hover effects — sirf jawab dene se pehle kaam karte hain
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
                    {option}  {/* Option ka text */}
                    {icon}    {/* Right side: check ya cross icon (jawab ke baad) */}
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

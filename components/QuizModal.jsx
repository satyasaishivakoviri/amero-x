import React, { useState, useEffect } from "react";

const QuizModal = ({ quest, isOpen, onClose, onComplete, loading }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isFinished, setIsFinished] = useState(false);
  const [isError, setIsError] = useState(false);

  const questions = quest.quizQuestions || [];
  const totalSteps = questions.length;
  const progress = ((currentStep + 1) / totalSteps) * 100;

  useEffect(() => {
    if (isOpen) {
      setCurrentStep(0);
      setAnswers({});
      setIsFinished(false);
      setIsError(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleOptionSelect = (optionIdx) => {
    setAnswers({ ...answers, [currentStep]: optionIdx });
  };

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      validateQuiz();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const validateQuiz = () => {
    let correctCount = 0;
    for (let i = 0; i < totalSteps; i++) {
        if (answers[i] === questions[i].correct) {
            correctCount++;
        }
    }

    const score = correctCount / totalSteps;
    setIsFinished(true);
    onComplete(score);
  };

  const retry = () => {
      setCurrentStep(0);
      setAnswers({});
      setIsFinished(false);
      setIsError(false);
  };

  const currentQuestion = questions[currentStep];
  const correctCount = Object.keys(answers).filter(i => answers[i] === questions[i].correct).length;

  return (
    <div className="quest-modal-overlay quiz-overlay" onClick={onClose}>
      <div className="quest-modal quiz-modal glass-morphism" onClick={(e) => e.stopPropagation()}>
        {/* Progress Bar */}
        <div className="quiz-progress-container">
          <div className="quiz-progress-bar" style={{ width: `${progress}%` }}></div>
        </div>

        <div className="quest-modal-header quiz-header">
          <div className="quiz-info">
            <span className="quiz-step-indicator">Question {currentStep + 1} of {totalSteps}</span>
            <h3 className="quiz-title">{quest.title}</h3>
          </div>
          <button className="quest-modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="quest-modal-body quiz-body">
          {isFinished ? (
            <div className="quiz-result success animate-fade-in">
              <div className="result-icon">{correctCount === totalSteps ? "🏆" : "🎯"}</div>
              <h4>{correctCount === totalSteps ? "Perfect Score!" : "Quiz Completed!"}</h4>
              <p>You got <strong>{correctCount} out of {totalSteps}</strong> correct.</p>
              <div className="score-badge">Score: {Math.round((correctCount / totalSteps) * 100)}%</div>
              <p style={{ marginTop: "15px", fontSize: "14px" }}>XP has been awarded based on your score.</p>
              <button className="quest-action-btn btn-amerox-gradient" onClick={onClose}>
                Close
              </button>
            </div>
          ) : isError ? (
            <div className="quiz-result failure animate-fade-in">
              <div className="result-icon">❌</div>
              <h4>Not quite right</h4>
              <p>Some of your answers were incorrect. Review the project details and try again!</p>
              <button className="quest-action-btn btn-amerox-gradient" onClick={retry}>
                Try Again
              </button>
            </div>
          ) : (
            <div className="quiz-question-step animate-fade-in">
              <p className="quiz-question-text">{currentQuestion.question}</p>
              <div className="quiz-options-grid">
                {currentQuestion.options.map((option, idx) => (
                  <button
                    key={idx}
                    className={`quiz-option-btn ${answers[currentStep] === idx ? "selected" : ""}`}
                    onClick={() => handleOptionSelect(idx)}
                  >
                    <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                    <span className="option-text">{option}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {!isFinished && !isError && (
          <div className="quest-modal-footer quiz-footer">
            <button 
              className="quiz-nav-btn back" 
              onClick={handleBack} 
              disabled={currentStep === 0}
            >
              Back
            </button>
            <button 
              className="quiz-nav-btn next btn-amerox-gradient" 
              onClick={handleNext}
              disabled={answers[currentStep] === undefined || loading}
            >
              {currentStep === totalSteps - 1 ? (loading ? "Verifying..." : "Finish Quiz") : "Next Question"}
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
        .quiz-overlay {
          background: rgba(0, 0, 0, 0);
          backdrop-filter: blur(0px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: overlayFadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes overlayFadeIn {
          to {
            background: rgba(0, 0, 0, 0.85);
            backdrop-filter: blur(12px);
          }
        }

        .glass-morphism {
          background: rgba(20, 21, 30, 0.8);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 217, 81, 0.2);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          animation: modalSlideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes modalSlideUp {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .quiz-modal {
          width: 90%;
          max-width: 500px;
          border-radius: 24px;
          overflow: hidden;
          position: relative;
        }

        .quiz-progress-container {
          height: 6px;
          background: rgba(255, 255, 255, 0.05);
          width: 100%;
        }

        .quiz-progress-bar {
          height: 100%;
          background: linear-gradient(90deg, #FFD951, #FDB648);
          transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .quiz-header {
          padding: 24px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .quiz-step-indicator {
          font-size: 12px;
          color: #FFD951;
          text-transform: uppercase;
          letter-spacing: 1px;
          font-weight: 600;
        }

        .quiz-title {
          margin-top: 4px;
          font-size: 20px;
          color: #fff;
        }

        .quiz-body {
          padding: 30px 24px;
        }

        .quiz-question-text {
          font-size: 18px;
          color: #fff;
          margin-bottom: 24px;
          line-height: 1.5;
        }

        .quiz-options-grid {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .quiz-option-btn {
          width: 100%;
          padding: 16px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          color: #fff;
          display: flex;
          align-items: center;
          gap: 16px;
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: left;
        }

        .quiz-option-btn:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(255, 217, 81, 0.3);
          transform: translateY(-2px);
        }

        .quiz-option-btn.selected {
          background: rgba(255, 217, 81, 0.1);
          border-color: #FFD951;
          box-shadow: 0 0 20px rgba(255, 217, 81, 0.1);
        }

        .option-letter {
          width: 32px;
          height: 32px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          color: #FFD951;
          flex-shrink: 0;
        }

        .selected .option-letter {
          background: #FFD951;
          color: #000;
        }

        .quiz-footer {
          padding: 24px;
          display: flex;
          justify-content: space-between;
          background: rgba(0, 0, 0, 0.2);
        }

        .quiz-nav-btn {
          padding: 12px 24px;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .quiz-nav-btn.back {
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #fff;
        }

        .quiz-nav-btn.back:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .quiz-result {
          text-align: center;
          padding: 20px 0;
        }

        .result-icon {
          font-size: 64px;
          margin-bottom: 20px;
        }

        .quiz-result h4 {
          font-size: 24px;
          color: #fff;
          margin-bottom: 12px;
        }

        .score-badge {
          display: inline-block;
          padding: 8px 16px;
          background: rgba(255, 217, 81, 0.1);
          border: 1px solid #FFD951;
          color: #FFD951;
          border-radius: 20px;
          font-weight: 700;
          font-size: 18px;
          margin-top: 10px;
        }

        .animate-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default QuizModal;

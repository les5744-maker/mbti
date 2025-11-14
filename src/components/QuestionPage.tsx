import type { Question } from '../types/mbti';
import './QuestionPage.css';

interface QuestionPageProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  onAnswer: (score: number) => void;
}

function QuestionPage({
  question,
  currentIndex,
  totalQuestions,
  onAnswer,
}: QuestionPageProps) {
  return (
    <div className="question-page">
      <div className="question-container">
        <div className="progress-section">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
            />
          </div>
          <p className="progress-text">
            {currentIndex + 1} / {totalQuestions}
          </p>
        </div>

        <div className="question-content" key={currentIndex}>
          <h2 className="question-text">{question.text}</h2>
          <div className="options-container">
            {question.options.map((option, index) => (
              <button
                key={index}
                className="option-button"
                onClick={() => onAnswer(option.score)}
              >
                {option.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuestionPage;

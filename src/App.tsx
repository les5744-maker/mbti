import { useState } from 'react';
import type { Scores } from './types/mbti';
import { questions } from './data/questions';
import WelcomePage from './components/WelcomePage';
import QuestionPage from './components/QuestionPage';
import ResultPage from './components/ResultPage';
import './App.css';

type Page = 'welcome' | 'question' | 'result';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('welcome');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Scores>({
    EI: 0,
    SN: 0,
    TF: 0,
    JP: 0,
  });

  const handleStart = () => {
    setCurrentPage('question');
    setCurrentQuestion(0);
    setScores({ EI: 0, SN: 0, TF: 0, JP: 0 });
  };

  const handleAnswer = (score: number) => {
    const question = questions[currentQuestion];
    const newScores = {
      ...scores,
      [question.dimension]: scores[question.dimension] + score,
    };
    setScores(newScores);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setCurrentPage('result');
    }
  };

  const handleRestart = () => {
    setCurrentPage('welcome');
    setCurrentQuestion(0);
    setScores({ EI: 0, SN: 0, TF: 0, JP: 0 });
  };

  const calculateMBTI = (): string => {
    const type =
      (scores.EI <= 0 ? 'E' : 'I') +
      (scores.SN <= 0 ? 'S' : 'N') +
      (scores.TF <= 0 ? 'T' : 'F') +
      (scores.JP <= 0 ? 'J' : 'P');
    return type;
  };

  return (
    <div className="app">
      {currentPage === 'welcome' && <WelcomePage onStart={handleStart} />}
      {currentPage === 'question' && (
        <QuestionPage
          question={questions[currentQuestion]}
          currentIndex={currentQuestion}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
        />
      )}
      {currentPage === 'result' && (
        <ResultPage mbtiType={calculateMBTI()} onRestart={handleRestart} />
      )}
    </div>
  );
}

export default App;

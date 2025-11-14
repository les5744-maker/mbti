import { mbtiResults } from '../data/results';
import './ResultPage.css';

interface ResultPageProps {
  mbtiType: string;
  onRestart: () => void;
}

function ResultPage({ mbtiType, onRestart }: ResultPageProps) {
  const result = mbtiResults[mbtiType];

  return (
    <div className="result-page">
      <div className="result-container">
        <div className="result-header">
          <h1 className="result-type">{result.type}</h1>
          <h2 className="result-title">{result.title}</h2>
          <p className="result-description">{result.description}</p>
        </div>

        <div className="result-sections">
          <div className="result-section">
            <h3 className="section-title">주요 특징</h3>
            <ul className="section-list">
              {result.characteristics.map((char, index) => (
                <li key={index} className="list-item">
                  {char}
                </li>
              ))}
            </ul>
          </div>

          <div className="result-section">
            <h3 className="section-title">강점</h3>
            <div className="tag-container">
              {result.strengths.map((strength, index) => (
                <span key={index} className="tag tag-strength">
                  {strength}
                </span>
              ))}
            </div>
          </div>

          <div className="result-section">
            <h3 className="section-title">약점</h3>
            <div className="tag-container">
              {result.weaknesses.map((weakness, index) => (
                <span key={index} className="tag tag-weakness">
                  {weakness}
                </span>
              ))}
            </div>
          </div>

          <div className="result-section">
            <h3 className="section-title">추천 직업</h3>
            <div className="tag-container">
              {result.careers.map((career, index) => (
                <span key={index} className="tag tag-career">
                  {career}
                </span>
              ))}
            </div>
          </div>
        </div>

        <button className="restart-button" onClick={onRestart}>
          다시 테스트하기
        </button>
      </div>
    </div>
  );
}

export default ResultPage;

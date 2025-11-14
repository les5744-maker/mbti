import './WelcomePage.css';

interface WelcomePageProps {
  onStart: () => void;
}

function WelcomePage({ onStart }: WelcomePageProps) {
  return (
    <div className="welcome-page">
      <div className="welcome-content">
        <h1 className="welcome-title">MBTI 성격 유형 테스트</h1>
        <p className="welcome-subtitle">
          나는 어떤 성격 유형일까요?
          <br />
          간단한 질문으로 알아보세요
        </p>
        <div className="welcome-info">
          <div className="info-item">
            <span className="info-icon">📝</span>
            <p>12개의 질문</p>
          </div>
          <div className="info-item">
            <span className="info-icon">⏱️</span>
            <p>약 3분 소요</p>
          </div>
          <div className="info-item">
            <span className="info-icon">🎯</span>
            <p>16가지 성격 유형</p>
          </div>
        </div>
        <button className="start-button" onClick={onStart}>
          테스트 시작하기
        </button>
      </div>
    </div>
  );
}

export default WelcomePage;

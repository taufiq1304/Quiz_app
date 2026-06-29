import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Result() {
  const location = useLocation();
  const navigate = useNavigate();

  // Retrieve state passed from navigation
  const score = location.state?.score;
  const totalQuestions = location.state?.totalQuestions;

  // Redirect to home if no score is found (e.g., direct URL access)
  useEffect(() => {
    if (score === undefined || totalQuestions === undefined) {
      navigate("/home");
    }
  }, [score, totalQuestions, navigate]);

  if (score === undefined || totalQuestions === undefined) {
    return null;
  }

  const percentage = Math.round((score / totalQuestions) * 100);

  // Determine feedback based on score
  let performanceTitle = "";
  let performanceMessage = "";
  let themeColor = "";
  let progressColor = "";

  if (percentage >= 80) {
    performanceTitle = "Excellent! 🏆";
    performanceMessage = "Fantastic job! You have fully mastered this subject.";
    themeColor = "#10B981"; // Emerald green
    progressColor = "linear-gradient(135deg, #34D399 0%, #059669 100%)";
  } else if (percentage >= 50) {
    performanceTitle = "Good Job! 👍";
    performanceMessage = "Well done! You have a solid understanding, but there's room to grow.";
    themeColor = "#F59E0B"; // Amber orange
    progressColor = "linear-gradient(135deg, #FBBF24 0%, #D97706 100%)";
  } else {
    performanceTitle = "Keep Practicing! 💪";
    performanceMessage = "Don't give up! Review the material and try again to improve your score.";
    themeColor = "#EF4444"; // Red/coral
    progressColor = "linear-gradient(135deg, #F87171 0%, #DC2626 100%)";
  }

  return (
    <div className="result-container">
      <div className="result-card">
        <div className="result-header">
          <h1 className="result-title">Quiz Completed!</h1>
          <p className="result-subtitle">Here is how you performed</p>
        </div>

        {/* Circular Score Visual */}
        <div className="result-score-container">
          <div className="result-circular-progress" style={{ border: `8px solid ${themeColor}22` }}>
            <div className="result-progress-fill" style={{ background: progressColor, height: `${percentage}%` }} />
            <div className="result-progress-text-container">
              <span className="result-percentage-text">{percentage}%</span>
              <span className="result-ratio-text">{score} / {totalQuestions} Correct</span>
            </div>
          </div>
        </div>

        {/* Feedback Section */}
        <div className="result-feedback-section">
          <h2 className="result-feedback-title" style={{ color: themeColor }}>{performanceTitle}</h2>
          <p className="result-feedback-text">{performanceMessage}</p>
        </div>

        {/* Action Buttons */}
        <div className="result-button-container">
          <button
            onClick={() => navigate("/questions")}
            style={{ backgroundColor: themeColor, boxShadow: `0 4px 14px ${themeColor}33` }}
          >
            Retry Quiz
          </button>
          <button
            onClick={() => navigate("/leaderboard")}
            className="btn-secondary"
          >
            View Leaderboard
          </button>
          <button
            onClick={() => navigate("/home")}
            className="result-btn-link"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}

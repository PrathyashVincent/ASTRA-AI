import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Result.css";

export default function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const [showAnswers, setShowAnswers] = useState(false);

  const data = location.state;

  if (!data) {
    return (
      <div className="result-container">
        <h1>No Result Found 😢</h1>
        <button onClick={() => navigate("/dashboard")}>
          Go to Dashboard
        </button>
      </div>
    );
  }

  const { score, total, topic, level, answers } = data;
  const percentage = Math.round((score / total) * 100);

  // ✅ SAVE COMPLETED LEVEL
  useEffect(() => {
    if (!level) return;

    const completed =
      JSON.parse(localStorage.getItem("completedLevels")) || [];

    if (!completed.includes(level)) {
      completed.push(level);
      localStorage.setItem("completedLevels", JSON.stringify(completed));
    }

    // ✅ SAVE USER MARKS
    const marks = JSON.parse(localStorage.getItem("userMarks")) || [];
    marks[level - 1] = percentage;
    localStorage.setItem("userMarks", JSON.stringify(marks));

    // ✅ SAVE QUIZ HISTORY WITH TIMESTAMP
    const history = JSON.parse(localStorage.getItem("quizHistory")) || [];
    history.push({
      timestamp: new Date().toISOString(),
      topic: topic,
      level: level,
      score: score,
      total: total,
      percentage: percentage,
    });
    localStorage.setItem("quizHistory", JSON.stringify(history));
  }, [level, score, total, topic, percentage]);

  return (
    <div className="result-container">
      <div className="result-card">
        <h1>🎯 Quiz Result</h1>
        <h2>{topic}</h2>

        <p className="score">
          {score} / {total}
        </p>

        <p className="percentage">{percentage}%</p>

        <div className="button-group">
          <button className="retry-btn" onClick={() => navigate("/quiz", { state: { topic, level } })}>
            🔄 Retry Quiz
          </button>
          <button className="answers-btn" onClick={() => setShowAnswers(!showAnswers)}>
            {showAnswers ? "Hide Answers" : "Show Answers"}
          </button>
          <button className="dashboard-btn" onClick={() => navigate("/dashboard")}>
            Back to Dashboard
          </button>
        </div>

        {showAnswers && answers && (
          <div className="answers-section">
            <h3>📋 Answer Review</h3>
            {answers.map((ans, idx) => (
              <div key={idx} className="answer-item">
                <p><strong>Q{idx + 1}:</strong> {ans.question}</p>
                <p className="user-answer">
                  Your Answer: <span className={ans.selected === ans.correct ? "correct" : "incorrect"}>{ans.selected}</span>
                </p>
                {ans.selected !== ans.correct && (
                  <p className="correct-answer">Correct Answer: <span className="correct">{ans.correct}</span></p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
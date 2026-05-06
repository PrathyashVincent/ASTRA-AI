import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const [completedLevels, setCompletedLevels] = useState([]);
  const [userMarks, setUserMarks] = useState([]);

  useEffect(() => {
    const loadData = () => {
      const stored =
        JSON.parse(localStorage.getItem("completedLevels")) || [];
      const marks = JSON.parse(localStorage.getItem("userMarks")) || [];
      setCompletedLevels(stored);
      setUserMarks(marks);
    };

    loadData();

    window.addEventListener("focus", loadData);
    return () => window.removeEventListener("focus", loadData);
  }, []);

  const openLesson = (level) => {
    const topics = [
      "Introduction",
      "Functions",
      "Data Types",
      "Operators",
      "Conditions",
      "Loops",
      "Variables",
      "Arrays",
      "Objects",
      "Advanced Concepts",
    ];

    navigate("/lesson", {
      state: {
        topic: topics[level - 1],
        level: level,
      },
    });
  };

  const isUnlocked = (level) => {
    if (level === 1) return true;
    return completedLevels.includes(level - 1);
  };

  // Calculate average marks
  const totalMarks = userMarks.reduce((a, b) => a + b, 0);
  const averageMarks = userMarks.length > 0 ? Math.round(totalMarks / userMarks.length) : 0;

  return (
    <div className="dashboard">
      <h1>📚 Your Dashboard</h1>

      <div className="stats">
        <h3>🔥 Streak: {completedLevels.length}</h3>
        <h3>📊 Completed: {completedLevels.length}/10</h3>
        <h3>⭐ Average Score: {averageMarks}%</h3>
      </div>

      {/* Progress Bar Chart */}
      <div className="progress-chart">
        <h2>📈 Your Progress & Marks</h2>
        <div className="chart-container">
          <div className="chart-wrapper">
            {[...Array(10)].map((_, index) => {
              const level = index + 1;
              const isCompleted = completedLevels.includes(level);
              const marks = userMarks[index] || 0;
              
              return (
                <div key={level} className="chart-bar">
                  <div className="bar-label">L{level}</div>
                  <div className="bar-container">
                    <div
                      className={`bar ${isCompleted ? 'completed' : 'pending'}`}
                      style={{
                        height: isCompleted ? `${Math.max(marks, 20)}%` : '10%'
                      }}
                    >
                      {isCompleted && <span className="bar-value">{marks}%</span>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <h2 style={{ marginTop: "40px" }}>🎮 Select a Level</h2>
      <div className="levels-container">
        {[...Array(10)].map((_, index) => {
          const level = index + 1;
          const unlocked = isUnlocked(level);

          return (
            <div
              key={level}
              className={`level-card ${unlocked ? "unlocked" : "locked"}`}
              onClick={() => unlocked && openLesson(level)}
            >
              <h2>Level {level}</h2>

              <p>
                {unlocked
                  ? "Click to learn"
                  : "🔒 Locked"}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;
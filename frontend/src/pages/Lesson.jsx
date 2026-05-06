import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Lesson.css";

export default function Lesson() {
  const location = useLocation();
  const navigate = useNavigate();

  const isCustom = !!location.state?.customDocumentId;

  const topic = location.state?.topic || "Introduction";
  const level = location.state?.level || 1; // 🔥 GET LEVEL
  const customDocumentId = location.state?.customDocumentId;
  const customContent = location.state?.customContent;


  const [content, setContent] = useState("Loading...");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getDifficultyEmoji = (level) => {
    if (level <= 3) return "🟢 Beginner";
    if (level <= 6) return "🟡 Intermediate";
    return "🔴 Advanced";
  };

  useEffect(() => {
    setLoading(true);
    setError("");

    if (isCustom) {
      if (customContent) {
        setContent(customContent);
        setLoading(false);
        return;
      }

      setError(
        "Custom content missing. Please upload again from Custom Level."
      );
      setLoading(false);
      return;
    }

    // existing topics/levels remain unchanged
    fetch("http://127.0.0.1:8000/api/lesson/", {


      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        topic: topic,
        level: level, // 🔥 SEND LEVEL
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        if (data.content) {
          setContent(data.content);
          setLoading(false);
        } else {
          setError("No content found for this lesson.");
          setLoading(false);
        }
      })
      .catch((err) => {
        setError("Failed to load lesson. Check if backend is running.");
        setLoading(false);
      });
  }, [topic, level, isCustom, customContent]);


  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "40px" }}>
        <div className="spinner"></div>
        <h2>Loading lesson...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="lesson-container">
        <div className="error-message">
          <h2>❌ {error}</h2>
          <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
        </div>
      </div>
    );
  }

  return (
    <div className="lesson-container">
      <div className="lesson-header">
        <h1 className="lesson-title">{topic}</h1>
        <span className="difficulty-badge">{getDifficultyEmoji(level)}</span>
      </div>

      <div className="lesson-content">
        {content.split("\n").map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      <div className="button-group">
        <button
          className="start-quiz-btn"
          onClick={() =>
            navigate("/quiz", {
              state: {
                topic,
                level,
                customDocumentId: isCustom ? customDocumentId : undefined,
              },
            })
          }

        >
          ✅ Start Quiz
        </button>
        <button
          className="back-btn"
          onClick={() => navigate("/dashboard")}
        >
          ← Back to Dashboard
        </button>
      </div>
    </div>
  );
}
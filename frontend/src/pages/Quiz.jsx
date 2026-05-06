import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Quiz.css";

export default function Quiz() {
  const location = useLocation();
  const navigate = useNavigate();

  const isCustom = !!location.state?.customDocumentId;

  const topic = location.state?.topic || "Introduction";
  const level = location.state?.level || 1;
  const customDocumentId = location.state?.customDocumentId;


  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");



    const runFetch = async () => {
      if (isCustom) {
        const res = await fetch("http://127.0.0.1:8000/api/custom/quiz/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ document_id: customDocumentId }),
        });

        const data = await res.json();
        if (data.questions && data.questions.length > 0) {
          setQuestions(data.questions);
          setLoading(false);
          return;
        }

        setError("No questions generated from uploaded document. Try again.");
        setLoading(false);
        return;
      }

      const res = await fetch("http://127.0.0.1:8000/api/quiz/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, previous_score: score }),
      });

      const data = await res.json();
      if (data.questions && data.questions.length > 0) {
        setQuestions(data.questions);
        setLoading(false);
        return;
      }

      setError("No questions generated. Try again.");
      setLoading(false);
    };

    runFetch().catch(() => {
      setError("Failed to load quiz. Check if backend is running.");
      setLoading(false);
    });
  }, [topic, isCustom, customDocumentId]);


  const handleNext = () => {
    const currentQ = questions[current];

    const isCorrect = selected === currentQ.answer;
    const nextScore = isCorrect ? score + 1 : score;

    // save answer (use local selected/currentQ to avoid state races)
    const answerRecord = {
      question: currentQ.question,
      selected: selected,
      correct: currentQ.answer,
    };

    setAnswers((prev) => [...prev, answerRecord]);
    setScore(nextScore);
    setSelected("");

    // move next or finish
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      // 🔥 NAVIGATE TO RESULT WITH DATA
      navigate("/result", {
        state: {
          score: nextScore,
          total: questions.length,
          level: level,
          topic: topic,
          answers: [...answers, answerRecord],
        },
      });
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "40px" }}>
        <div className="spinner"></div>
        <h2>Loading quiz...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="quiz-container">
        <div className="error-message">
          <h2>❌ {error}</h2>
          <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="quiz-container">
        <div className="error-message">
          <h2>❌ No questions available</h2>
          <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
        </div>
      </div>
    );
  }

  const q = questions[current];

  return (
    <div className="quiz-container">
      <h2>{topic} Quiz</h2>
      <p className="progress-text">Question {current + 1} of {questions.length}</p>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${((current + 1) / questions.length) * 100}%` }}></div>
      </div>

      <div className="question-card">
        <p>
          {current + 1}. {q.question}
        </p>

        <div className="options">
          {q.options.map((opt, i) => (
            <button
              key={i}
              className={selected === opt ? "selected" : ""}
              onClick={() => setSelected(opt)}
            >
              {opt}
            </button>
          ))}
        </div>

        <button
          className="next-btn"
          onClick={handleNext}
          disabled={!selected}
        >
          {current + 1 === questions.length ? "Finish Quiz" : "Next"}
        </button>
      </div>
    </div>
  );
}
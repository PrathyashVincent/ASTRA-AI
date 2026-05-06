export default function About() {
  return (
    <div style={{ 
      padding: "40px", 
      minHeight: "calc(100vh - 70px)",
      background: "linear-gradient(135deg, #f5f0ff, #f0f9ff)",
      color: "#1a1a2e"
    }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <h1 style={{
          fontSize: "48px",
          fontWeight: "bold",
          marginBottom: "20px",
          background: "linear-gradient(90deg, #7c3aed, #22d3ee)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}>
          About AI Learn
        </h1>

        <div style={{
          background: "rgba(124, 58, 237, 0.05)",
          border: "1px solid rgba(124, 58, 237, 0.2)",
          padding: "30px",
          borderRadius: "12px",
          lineHeight: "1.8",
          fontSize: "18px",
          color: "#1a1a2e"
        }}>
          <p style={{ marginBottom: "20px" }}>
            🎓 <strong>AI Learn</strong> is an innovative educational platform that combines the power of artificial intelligence with gamification principles to create an engaging and effective learning experience.
          </p>

          <h2 style={{
            fontSize: "24px",
            fontWeight: "bold",
            margin: "30px 0 15px 0",
            background: "linear-gradient(90deg, #7c3aed, #4f46e5)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            Our Mission
          </h2>
          <p style={{ marginBottom: "20px" }}>
            We believe learning should be fun, interactive, and personalized. Our platform uses AI to adapt to each student's learning pace and style, making education more accessible and enjoyable for everyone.
          </p>

          <h2 style={{
            fontSize: "24px",
            fontWeight: "bold",
            margin: "30px 0 15px 0",
            background: "linear-gradient(90deg, #7c3aed, #4f46e5)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            Key Features
          </h2>
          <ul style={{
            marginLeft: "20px",
            marginBottom: "20px"
          }}>
            <li style={{ marginBottom: "10px" }}>🤖 <strong>AI-Powered Content:</strong> Smart lesson generation based on your learning needs</li>
            <li style={{ marginBottom: "10px" }}>🎮 <strong>Gamification:</strong> Earn XP, unlock levels, and compete on leaderboards</li>
            <li style={{ marginBottom: "10px" }}>📊 <strong>Adaptive Learning:</strong> Personalized quizzes that adjust to your knowledge level</li>
            <li style={{ marginBottom: "10px" }}>🏆 <strong>Progress Tracking:</strong> Monitor your growth and achievements in real-time</li>
          </ul>

          <h2 style={{
            fontSize: "24px",
            fontWeight: "bold",
            margin: "30px 0 15px 0",
            background: "linear-gradient(90deg, #7c3aed, #4f46e5)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            Get Started
          </h2>
          <p>
            Ready to transform your learning journey? Start with Level 1 on the Dashboard and unlock new levels as you progress. Each level covers essential programming concepts from basics to advanced topics.
          </p>
        </div>
      </div>
    </div>
  );
}
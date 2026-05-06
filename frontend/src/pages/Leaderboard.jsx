export default function Leaderboard() {
  const users = [
    { name: "Player1", xp: 1200 },
    { name: "Player2", xp: 900 }
  ];

  return (
    <div style={{ 
      padding: "40px", 
      minHeight: "calc(100vh - 70px)",
      background: "linear-gradient(135deg, #f5f0ff, #f0f9ff)",
      color: "#1a1a2e"
    }}>
      <h1 style={{
        fontSize: "36px",
        fontWeight: "bold",
        marginBottom: "30px",
        background: "linear-gradient(90deg, #7c3aed, #22d3ee)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent"
      }}>
        🏆 Leaderboard
      </h1>

      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        {users.map((u, i) => (
          <div key={i} style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "rgba(124, 58, 237, 0.05)",
            border: "1px solid rgba(124, 58, 237, 0.2)",
            padding: "16px 20px",
            marginTop: "12px",
            borderRadius: "10px",
            fontSize: "18px",
            fontWeight: "500",
            transition: "all 0.3s ease"
          }}>
            <span style={{ color: "#1a1a2e" }}>#{i + 1} {u.name}</span>
            <span style={{
              background: "linear-gradient(90deg, #7c3aed, #4f46e5)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontWeight: "bold",
              fontSize: "20px"
            }}>
              {u.xp} XP
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
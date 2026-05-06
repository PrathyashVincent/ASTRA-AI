import { useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ isLoggedIn, onLoginClick, onLogout }) {
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    onLogout();
    navigate("/"); // go to home after logout
  };

  return (
    <div className="navbar">
      <div className="logo" onClick={() => navigate("/")}>
        ASTRA
      </div>

      <div className="nav-links">
        <span onClick={() => navigate("/")}>Home</span>
        <span onClick={() => navigate("/about")}>About</span>

        {isLoggedIn && (
          <>
            <span onClick={() => navigate("/dashboard")}>Dashboard</span>
            <span onClick={() => navigate("/leaderboard")}>Leaderboard</span>
          </>
        )}

        {!isLoggedIn ? (
          <button className="login-btn" onClick={onLoginClick}>
            Login
          </button>
        ) : (
          <button className="logout-btn" onClick={handleLogoutClick}>
            Logout
          </button>
        )}
      </div>
    </div>
  );
}
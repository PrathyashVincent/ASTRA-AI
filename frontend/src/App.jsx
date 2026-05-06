import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate

} from "react-router-dom";

import { useState } from "react";


import Home from "./pages/Home";
import About from "./pages/About";
import Dashboard from "./pages/Dashboard";
import DashboardCustomLevel from "./pages/DashboardCustomLevel";
import Lesson from "./pages/Lesson";
import Quiz from "./pages/Quiz";
import Result from "./pages/Result";
import Leaderboard from "./pages/Leaderboard";


import Navbar from "./components/Navbar";
import LoginModal from "./components/LoginModal";

// 🔐 PROTECTED ROUTE
function ProtectedRoute({ isLoggedIn, children }) {
  return isLoggedIn ? children : <Navigate to="/" />;
}

// 🎯 LAYOUT
function Layout({ isLoggedIn, setShowLogin, handleLogout }) {


  return (
    <>
      <Navbar
        isLoggedIn={isLoggedIn}
        onLoginClick={() => setShowLogin(true)}
        onLogout={handleLogout}
      />

      <Routes>
        {/* PUBLIC */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        {/* PROTECTED */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/custom-level"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <DashboardCustomLevel />
            </ProtectedRoute>
          }
        />


        <Route
          path="/lesson"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Lesson />
            </ProtectedRoute>
          }
        />

        <Route
          path="/quiz"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Quiz />
            </ProtectedRoute>
          }
        />

        <Route
          path="/result"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Result />
            </ProtectedRoute>
          }
        />

        <Route
          path="/leaderboard"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Leaderboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

function AppContent() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setShowLogin(false);
    navigate("/dashboard");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <>
      <Layout
        isLoggedIn={isLoggedIn}
        setShowLogin={setShowLogin}
        handleLogout={handleLogout}
      />

      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </>
  );
}
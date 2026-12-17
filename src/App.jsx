import "./App.css";
import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";

import HomePage from "@/pages/HomePage";
import LoginPage from "@/pages/LoginPage";
import AdminPage from "@/pages/AdminPage";
import SignupPage from "@/pages/SignUpPage";
import AdminUsersPage from "@/pages/AdminUsersPage";
import NotFoundPage from "@/pages/NotFoundPage";
import ConferenceDetailPage from "@/pages/ConferenceDetailPage";

import Navbar from "@/components/Navbar";

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogin = (userData, token) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", token);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  const isAdmin = user?.type === "admin";

  return (
    <>
      <BrowserRouter>
        <div className="dark min-h-screen bg-background text-foreground">
          <Navbar user={user} isAdmin={isAdmin} onLogout={handleLogout} />

          <main className="container mx-auto px-4 py-8">
            <Routes>
              {/* Page Home */}
              <Route path="/" element={<HomePage isAdmin={isAdmin} />} />
              {/* Page details conf */}
              <Route
                path="/conferences/:id"
                element={<ConferenceDetailPage />}
              />

              {/* Connexion (redirige vers l'accueil si déjà connecté) */}
              <Route
                path="/login"
                element={
                  !user ? (
                    <LoginPage onLogin={handleLogin} />
                  ) : (
                    <Navigate to="/" />
                  )
                }
              />

              {/* Creation de compte */}
              <Route
                path="/signup"
                element={!user ? <SignupPage /> : <Navigate to="/" />}
              />

              {/* Route protégée Admin */}
              <Route
                path="/admin"
                element={
                  isAdmin ? <AdminPage /> : <Navigate to="/login" replace />
                }
              />
              <Route
                path="/admin/users"
                element={
                  isAdmin ? (
                    <AdminUsersPage currentUser={user} />
                  ) : (
                    <Navigate to="/login" replace />
                  )
                }
              />
              <Route path="/404" element={<NotFoundPage />} />
              <Route path="*" element={<Navigate to="/404" replace />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </>
  );
}

export default App;

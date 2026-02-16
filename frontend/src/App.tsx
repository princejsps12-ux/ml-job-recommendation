import { Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import { useEffect, useState } from "react";

// TEMPORARY DEV MODE - AUTH DISABLED
// const isAuthenticated = () => !!localStorage.getItem("token");
//
// const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
//   if (!isAuthenticated()) {
//     return <Navigate to="/login" replace />;
//   }
//   return children;
// };

function App() {
  // TEMPORARY DEV MODE - AUTH DISABLED
  const [_authed, setAuthed] = useState(true);

  useEffect(() => {
    // TEMPORARY DEV MODE - AUTH DISABLED
    const handler = () => setAuthed(true);
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Routes>
        {/* TEMPORARY DEV MODE - AUTH DISABLED */}
        {/* Login and register routes remain defined but are not required */}
        <Route path="/login" element={<DashboardPage />} />
        <Route path="/register" element={<DashboardPage />} />
        <Route path="/" element={<DashboardPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;


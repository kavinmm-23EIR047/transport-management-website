import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import Home from "./components/Home"; // ✅ Import Home
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";

export default function App() {
  const { user } = useContext(AuthContext);

  return (
    <BrowserRouter>
      <Routes>
        {/* Home page accessible to all */}
        <Route path="/" element={<Home />} />

        {/* Auth Pages */}
        <Route path="/login" element={!user ? <Login /> : <Navigate to={user.role === "admin" ? "/admin" : "/user"} />} />
        <Route path="/signup" element={!user ? <Signup /> : <Navigate to={user.role === "admin" ? "/admin" : "/user"} />} />

        {/* Dashboards */}
        {user?.role === "admin" && (
          <Route path="/admin" element={<AdminDashboard />} />
        )}
        {user?.role === "user" && (
          <Route path="/user" element={<UserDashboard />} />
        )}

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

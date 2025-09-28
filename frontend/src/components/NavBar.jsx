import { useContext, useState, useRef, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Bell, Home, Menu, X } from "lucide-react";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [showProfileCard, setShowProfileCard] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [notifications, setNotifications] = useState(3);
  const profileRef = useRef(null);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileCard(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getInitials = (name) => {
    if (!name) return "";
    return name.split(" ").map((n) => n[0]).join("").toUpperCase();
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-green-500 text-white px-6 py-3 flex justify-between items-center shadow-md sticky top-0 z-50">
      {/* Left: Logo */}
      <div className="flex items-center gap-4">
        <h1
          className="text-2xl font-bold cursor-pointer hover:scale-105 transition-transform"
          onClick={() => navigate("/")}
        >
          TransportHub
        </h1>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-4">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 bg-white text-blue-600 px-4 py-2 rounded-full shadow hover:shadow-lg transition font-medium"
        >
          <Home className="w-5 h-5" />
          Home
        </button>

        {user && (
          <>
            {/* Notification Bell */}
            <div className="relative cursor-pointer">
              <Bell className="w-6 h-6 text-white hover:text-yellow-200 transition" />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {notifications}
                </span>
              )}
            </div>

            {/* Profile */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setShowProfileCard(!showProfileCard)}
                className="flex items-center gap-2 bg-white text-gray-800 px-3 py-2 rounded-full shadow hover:shadow-lg transition"
              >
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                  {getInitials(user.name)}
                </div>
                <span className="font-medium">{user.name}</span>
              </button>

              {showProfileCard && (
                <div className="absolute right-0 mt-2 w-64 bg-white text-gray-800 rounded-xl shadow-lg border border-gray-200 overflow-hidden z-50 animate-fade-in">
                  <div className="p-4 space-y-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                        {getInitials(user.name)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">{user.name}</h3>
                        <p className="text-sm text-gray-500">{user.email}</p>
                        <p className="text-sm text-gray-500 capitalize">
                          Role: {user.role || "User"}
                        </p>
                      </div>
                    </div>

                    {user.role === "admin" && (
                      <div className="mt-3 space-y-2">
                        <button
                          onClick={() => navigate("/admin/add-bus")}
                          className="w-full text-left px-4 py-2 hover:bg-blue-100 rounded transition"
                        >
                          ➕ Add Bus
                        </button>
                        <button
                          onClick={() => navigate("/admin/users")}
                          className="w-full text-left px-4 py-2 hover:bg-blue-100 rounded transition"
                        >
                          👥 Manage Users
                        </button>
                        <button
                          onClick={() => navigate("/admin/reports")}
                          className="w-full text-left px-4 py-2 hover:bg-blue-100 rounded transition"
                        >
                          📊 Reports
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="border-t border-gray-200">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 hover:bg-red-500 hover:text-white transition"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {!user && (
          <>
            <button
              onClick={() => navigate("/login")}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition"
            >
              Login
            </button>
            <button
              onClick={() => navigate("/signup")}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition"
            >
              Sign Up
            </button>
          </>
        )}
      </div>

      {/* Mobile Hamburger */}
      <div className="md:hidden flex items-center">
        <button
          onClick={() => setShowMobileMenu(!showMobileMenu)}
          className="focus:outline-none"
        >
          {showMobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="absolute top-full left-0 w-full bg-white text-gray-800 shadow-md flex flex-col gap-2 p-4 md:hidden z-40">
          <button
            onClick={() => {
              navigate("/");
              setShowMobileMenu(false);
            }}
            className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded"
          >
            <Home className="w-5 h-5 text-blue-600" />
            Home
          </button>

          {user ? (
            <>
              <button
                onClick={() => {
                  navigate("/admin/add-bus");
                  setShowMobileMenu(false);
                }}
                className="px-3 py-2 hover:bg-gray-100 rounded"
              >
                ➕ Add Bus
              </button>
              <button
                onClick={() => {
                  navigate("/admin/users");
                  setShowMobileMenu(false);
                }}
                className="px-3 py-2 hover:bg-gray-100 rounded"
              >
                👥 Manage Users
              </button>
              <button
                onClick={() => {
                  navigate("/admin/reports");
                  setShowMobileMenu(false);
                }}
                className="px-3 py-2 hover:bg-gray-100 rounded"
              >
                📊 Reports
              </button>
              <button
                onClick={() => {
                  handleLogout();
                  setShowMobileMenu(false);
                }}
                className="px-3 py-2 hover:bg-red-500 hover:text-white rounded"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => {
                  navigate("/login");
                  setShowMobileMenu(false);
                }}
                className="px-3 py-2 hover:bg-gray-100 rounded"
              >
                Login
              </button>
              <button
                onClick={() => {
                  navigate("/signup");
                  setShowMobileMenu(false);
                }}
                className="px-3 py-2 hover:bg-gray-100 rounded"
              >
                Sign Up
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

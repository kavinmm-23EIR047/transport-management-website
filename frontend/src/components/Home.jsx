import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Home() {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  const handleViewBuses = () => {
    if (user?.role === "admin") {
      navigate("/admin");
    } else if (user?.role === "user") {
      navigate("/user");
    } else {
      navigate("/login");
    }
  };

  const handleAdminPanel = () => {
    if (user?.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/login");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-600">TransportHub</h1>
            </div>
            <div className="flex items-center gap-4">
              {user ? (
                <div className="flex items-center gap-4">
                  <span className="text-gray-700">Welcome, {user.name || user.email}</span>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm font-medium">
                    {user.role}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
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
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center h-[80vh] flex items-center justify-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1920&q=80')",
        }}
      >
        <div className="text-center text-white px-6 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-lg">
            Smart Transport
            <span className="text-blue-400"> Management</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 drop-shadow-md opacity-90">
            Experience seamless bus management with real-time tracking, intelligent routing, and comprehensive fleet oversight
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
            <button
              onClick={handleViewBuses}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition transform hover:scale-105 shadow-xl"
            >
              🚌 View Fleet
            </button>
            {user?.role === "admin" && (
              <button
                onClick={handleAdminPanel}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition transform hover:scale-105 shadow-xl"
              >
                ⚙️ Admin Dashboard
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Bus Fleet Showcase */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              Our Modern Fleet
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              State-of-the-art buses equipped with the latest technology for comfort, safety, and efficiency
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Bus Card 1 */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition duration-300">
              <div className="h-48 bg-gradient-to-br from-blue-500 to-blue-700 relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=500&q=80" 
                  alt="City Bus"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4">
                  <span className="bg-white bg-opacity-90 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                    City Route
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-800">Urban Express</h3>
                <p className="text-gray-600 mb-4">High-capacity buses perfect for busy city routes with enhanced comfort features.</p>
                <div className="flex justify-between items-center">
                  <span className="text-blue-600 font-semibold">50+ Seats</span>
                  <span className="text-green-600 font-semibold">Eco-Friendly</span>
                </div>
              </div>
            </div>

            {/* Bus Card 2 */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition duration-300">
              <div className="h-48 bg-gradient-to-br from-green-500 to-green-700 relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?auto=format&fit=crop&w=500&q=80" 
                  alt="Luxury Coach"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4">
                  <span className="bg-white bg-opacity-90 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                    Long Distance
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-800">Luxury Coach</h3>
                <p className="text-gray-600 mb-4">Premium comfort for long-distance travel with reclining seats and entertainment systems.</p>
                <div className="flex justify-between items-center">
                  <span className="text-blue-600 font-semibold">35 Seats</span>
                  <span className="text-purple-600 font-semibold">Premium</span>
                </div>
              </div>
            </div>

            {/* Bus Card 3 */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition duration-300">
              <div className="h-48 bg-gradient-to-br from-orange-500 to-orange-700 relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1468164016595-6108e4c60c8b?auto=format&fit=crop&w=500&q=80" 
                  alt="School Bus"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4">
                  <span className="bg-white bg-opacity-90 text-orange-800 px-3 py-1 rounded-full text-sm font-semibold">
                    School Route
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-800">School Transport</h3>
                <p className="text-gray-600 mb-4">Safe and reliable school buses with enhanced safety features and GPS tracking.</p>
                <div className="flex justify-between items-center">
                  <span className="text-blue-600 font-semibold">40 Seats</span>
                  <span className="text-red-600 font-semibold">Safety First</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              Why Choose TransportHub
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions for modern transportation management
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center transform hover:shadow-2xl transition duration-300">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">📍</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Real-Time Tracking</h3>
              <p className="text-gray-600 leading-relaxed">
                Monitor your entire fleet in real-time with GPS tracking, route optimization, and live updates for passengers and administrators.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center transform hover:shadow-2xl transition duration-300">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">⚡</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Smart Scheduling</h3>
              <p className="text-gray-600 leading-relaxed">
                Intelligent scheduling system that optimizes routes, reduces fuel consumption, and ensures timely arrivals and departures.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center transform hover:shadow-2xl transition duration-300">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🛡️</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Safety & Security</h3>
              <p className="text-gray-600 leading-relaxed">
                Advanced safety features including driver monitoring, emergency alerts, and comprehensive insurance coverage for peace of mind.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center transform hover:shadow-2xl transition duration-300">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">📱</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Mobile App Integration</h3>
              <p className="text-gray-600 leading-relaxed">
                User-friendly mobile applications for both passengers and drivers with booking, tracking, and communication features.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center transform hover:shadow-2xl transition duration-300">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">📊</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Analytics Dashboard</h3>
              <p className="text-gray-600 leading-relaxed">
                Comprehensive analytics and reporting tools to track performance, fuel efficiency, maintenance schedules, and revenue.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center transform hover:shadow-2xl transition duration-300">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🔧</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Maintenance Management</h3>
              <p className="text-gray-600 leading-relaxed">
                Automated maintenance scheduling, service reminders, and fleet health monitoring to ensure optimal performance and safety.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-700">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Transport Management?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who have revolutionized their transportation operations with TransportHub.
          </p>
          
          {!user ? (
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button
                onClick={() => navigate("/signup")}
                className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-xl font-bold text-lg transition transform hover:scale-105 shadow-xl"
              >
                Get Started Today
              </button>
              <button
                onClick={() => navigate("/login")}
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-xl font-bold text-lg transition transform hover:scale-105"
              >
                Sign In
              </button>
            </div>
          ) : (
            <button
              onClick={handleViewBuses}
              className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-xl font-bold text-lg transition transform hover:scale-105 shadow-xl"
            >
              Explore Your Dashboard
            </button>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-blue-400">TransportHub</h3>
              <p className="text-gray-300 leading-relaxed">
                The future of transportation management is here. Efficient, reliable, and smart solutions for modern transport needs.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-blue-400 transition">Home</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">About</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Services</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-blue-400 transition">Fleet Management</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Route Planning</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Driver Management</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Analytics</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-gray-300">
                <p>📧 info@transporthub.com</p>
                <p>📞 +1 (555) 123-4567</p>
                <p>📍 123 Transport St, City, State 12345</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 TransportHub. All rights reserved. | Privacy Policy | Terms of Service
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
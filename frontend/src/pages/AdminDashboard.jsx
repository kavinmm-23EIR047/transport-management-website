import { useEffect, useState } from "react";
import axios from "../api/axios";
import BusForm from "../components/BusForm";
import BusList from "../components/BusList";
import Navbar from "../components/Navbar";

export default function AdminDashboard() {
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchBuses = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/buses");
      setBuses(res.data);
    } catch (err) {
      console.error("Failed to fetch buses:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBuses();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="p-6 max-w-7xl mx-auto">
        {/* Page Header */}
        <h2 className="text-4xl font-extrabold text-gray-800 mb-10 text-center">
          Admin Dashboard
        </h2>

        {/* Main Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Add Bus Card */}
          <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-200 hover:shadow-2xl transition-all">
            <h3 className="text-2xl font-semibold text-gray-700 mb-6">
              Add New Bus
            </h3>
            <BusForm onSuccess={fetchBuses} />
          </div>

          {/* Bus List Card */}
          <div className="xl:col-span-2 bg-white rounded-3xl shadow-lg p-8 border border-gray-200 hover:shadow-2xl transition-all flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-semibold text-gray-700">
                All Buses ({buses.length})
              </h3>
              <button
                onClick={fetchBuses}
                className="px-5 py-2 bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white font-medium rounded-xl transition"
              >
                Refresh
              </button>
            </div>

            {/* Bus List or Loader */}
            {loading ? (
              <div className="flex justify-center py-20">
                <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
              </div>
            ) : buses.length === 0 ? (
              <p className="text-gray-500 text-center py-10">
                No buses found.
              </p>
            ) : (
              <BusList buses={buses} isAdmin={true} onChange={fetchBuses} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

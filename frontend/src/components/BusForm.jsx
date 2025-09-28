import { useState, useEffect } from "react";
import { Bus, User, Phone, MapPin, CheckCircle, XCircle } from "lucide-react";
import axios from "../api/axios";

export default function BusForm({ onSuccess = () => {}, initialData = null, onCancel }) {
  const [busNo, setBusNo] = useState("");
  const [driverName, setDriverName] = useState("");
  const [driverNo, setDriverNo] = useState("");
  const [category, setCategory] = useState("trip");
  const [availability, setAvailability] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setBusNo(initialData.busNo);
      setDriverName(initialData.driverName);
      setDriverNo(initialData.driverNo);
      setCategory(initialData.category);
      setAvailability(initialData.availability);
    }
  }, [initialData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (initialData) {
        await axios.put(`/buses/${initialData._id}`, {
          busNo,
          driverName,
          driverNo,
          category,
          availability,
        });
      } else {
        await axios.post("/buses", {
          busNo,
          driverName,
          driverNo,
          category,
          availability,
        });
      }
      onSuccess();
      if (!initialData) {
        setBusNo("");
        setDriverName("");
        setDriverNo("");
        setCategory("trip");
        setAvailability(true);
      }
    } catch (error) {
      console.error("Bus operation failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 space-y-6" onSubmit={handleSubmit}>
      <h2 className="text-2xl font-bold text-gray-800">
        {initialData ? "Update Bus Details" : "Add New Bus"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="relative">
          <Bus className="absolute top-3 left-3 w-5 h-5 text-blue-500" />
          <input
            type="text"
            placeholder="Bus Number"
            className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition"
            value={busNo}
            onChange={(e) => setBusNo(e.target.value)}
            required
          />
        </div>

        <div className="relative">
          <User className="absolute top-3 left-3 w-5 h-5 text-green-500" />
          <input
            type="text"
            placeholder="Driver Name"
            className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition"
            value={driverName}
            onChange={(e) => setDriverName(e.target.value)}
            required
          />
        </div>

        <div className="relative">
          <Phone className="absolute top-3 left-3 w-5 h-5 text-blue-500" />
          <input
            type="tel"
            placeholder="Driver Contact"
            className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition"
            value={driverNo}
            onChange={(e) => setDriverNo(e.target.value)}
            required
          />
        </div>

        <div className="relative">
          <MapPin className="absolute top-3 left-3 w-5 h-5 text-purple-500" />
          <select
            className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none transition"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="trip">🚌 Trip Bus</option>
            <option value="route">🛣️ Route Bus</option>
          </select>
        </div>

        <div className="flex space-x-4 md:col-span-2">
          <button
            type="button"
            onClick={() => setAvailability(true)}
            className={`flex-1 flex items-center justify-center px-4 py-3 rounded-xl font-semibold transition ${
              availability
                ? "bg-green-100 text-green-700 border-2 border-green-300 shadow-md"
                : "bg-gray-100 text-gray-600 border-2 border-gray-200 hover:bg-gray-50"
            }`}
          >
            <CheckCircle className="w-5 h-5 mr-2" /> Available
          </button>

          <button
            type="button"
            onClick={() => setAvailability(false)}
            className={`flex-1 flex items-center justify-center px-4 py-3 rounded-xl font-semibold transition ${
              !availability
                ? "bg-red-100 text-red-700 border-2 border-red-300 shadow-md"
                : "bg-gray-100 text-gray-600 border-2 border-gray-200 hover:bg-gray-50"
            }`}
          >
            <XCircle className="w-5 h-5 mr-2" /> Not Available
          </button>
        </div>
      </div>

      <div className="flex space-x-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition disabled:opacity-50 disabled:cursor-not-allowed justify-center flex items-center"
        >
          {isSubmitting ? "Processing..." : initialData ? "Update Bus" : "Add Bus"}
        </button>
        {initialData && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 rounded-xl transition"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

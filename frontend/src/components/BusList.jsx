import { useState } from "react";
import { Bus, User, Phone, CheckCircle, XCircle, Trash2, Edit3 } from "lucide-react";
import axios from "../api/axios";
import BusForm from "./BusForm";

export default function BusList({ buses, isAdmin, onChange }) {
  const [editingBusId, setEditingBusId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedBusId, setSelectedBusId] = useState(null);

  const confirmDelete = (id) => {
    setSelectedBusId(id);
    setShowDeleteModal(true);
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`/buses/${selectedBusId}`);
      onChange();
    } catch (err) {
      console.error("Delete failed:", err);
    } finally {
      setShowDeleteModal(false);
      setSelectedBusId(null);
    }
  };

  const handleUpdateSuccess = () => {
    setEditingBusId(null);
    onChange();
  };

  return (
    <div className="space-y-6 relative">
      {buses.map((bus) => (
        <div
          key={bus._id}
          className="bg-white rounded-3xl shadow-lg border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
        >
          {/* Header */}
          <div
            className={`px-6 py-4 flex items-center justify-between ${
              bus.availability
                ? "bg-green-50 border-b border-green-100"
                : "bg-red-50 border-b border-red-100"
            }`}
          >
            <div className="flex items-center space-x-4">
              <div
                className={`p-3 rounded-full flex items-center justify-center ${
                  bus.availability ? "bg-green-100" : "bg-red-100"
                }`}
              >
                <Bus
                  className={`w-6 h-6 ${
                    bus.availability ? "text-green-600" : "text-red-600"
                  }`}
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">{bus.busNo}</h3>
                <div className="flex items-center space-x-2 mt-1">
                  {bus.availability ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-medium text-green-700">
                        Available
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-red-600" />
                      <span className="text-sm font-medium text-red-700">
                        Not Available
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div
              className={`px-4 py-1 rounded-full text-sm font-semibold ${
                bus.category === "trip"
                  ? "bg-blue-100 text-blue-700 border border-blue-200"
                  : "bg-purple-100 text-purple-700 border border-purple-200"
              }`}
            >
              {bus.category === "trip" ? "🚌 Trip Bus" : "🛣️ Route Bus"}
            </div>
          </div>

          {/* Body */}
          <div className="px-6 py-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-0">
            <div className="flex-1 space-y-4">
              {/* Driver */}
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-full">
                  <User className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Driver</p>
                  <p className="text-lg font-semibold text-gray-800">
                    {bus.driverName}
                  </p>
                </div>
              </div>

              {/* Contact */}
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-full">
                  <Phone className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Contact</p>
                  <p className="text-lg font-semibold text-gray-800">
                    {bus.driverNo}
                  </p>
                </div>
              </div>
            </div>

            {/* Admin Buttons */}
            {isAdmin && (
              <div className="flex flex-wrap gap-3 mt-4 md:mt-0">
                <button
                  onClick={() =>
                    setEditingBusId(editingBusId === bus._id ? null : bus._id)
                  }
                  className="flex items-center px-4 py-2 rounded-xl bg-yellow-100 text-yellow-700 hover:bg-yellow-200 space-x-2 transition-all"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => confirmDelete(bus._id)}
                  className="flex items-center px-4 py-2 rounded-xl bg-red-500 text-white hover:bg-red-600 space-x-2 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete</span>
                </button>
              </div>
            )}
          </div>

          {/* Inline Edit Form */}
          {isAdmin && editingBusId === bus._id && (
            <div className="px-6 py-4 border-t border-gray-100 bg-gray-50">
              <BusForm
                key={bus._id}
                initialData={bus}
                onSuccess={handleUpdateSuccess}
                onCancel={() => setEditingBusId(null)}
              />
            </div>
          )}
        </div>
      ))}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-96 space-y-4">
            <h2 className="text-xl font-semibold text-gray-800">
              Confirm Delete
            </h2>
            <p className="text-gray-600">
              Are you sure you want to delete this bus? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-4 mt-4">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

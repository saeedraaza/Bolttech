"use client";

import { useState } from "react";
import { format } from "date-fns";
import { bookingService } from "@/services/api";
import { BookingResponse } from "@/types";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    userId: "",
    carId: "",
    startDate: "",
    endDate: "",
    licenseNumber: "",
    licenseExpiryDate: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<BookingResponse | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      const booking = await bookingService.createBooking(formData);
      setSuccess(booking);
      setFormData({
        userId: "",
        carId: "",
        startDate: "",
        endDate: "",
        licenseNumber: "",
        licenseExpiryDate: "",
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create booking");
    } finally {
      setLoading(false);
    }
  };

  const getTodayDate = () => {
    return format(new Date(), "yyyy-MM-dd");
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="userId" className="block text-sm font-medium text-gray-700 mb-1">
              User ID <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="userId"
              name="userId"
              value={formData.userId}
              onChange={handleChange}
              placeholder="e.g., user-123"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <p className="mt-1 text-xs text-gray-500">
              Your unique user identifier (in production, this would come from your login session)
            </p>
          </div>

          <div>
            <label htmlFor="carId" className="block text-sm font-medium text-gray-700 mb-1">
              Car ID <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="carId"
              name="carId"
              value={formData.carId}
              onChange={handleChange}
              placeholder="e.g., 68ef474d61a8566eae2e3ab4"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <p className="mt-1 text-xs text-gray-500">From car availability search</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-1">
              Start Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              id="startDate"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              min={getTodayDate()}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-1">
              End Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              id="endDate"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              min={formData.startDate || getTodayDate()}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="border-t border-gray-200 pt-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Driver License Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="licenseNumber" className="block text-sm font-medium text-gray-700 mb-1">
                License Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="licenseNumber"
                name="licenseNumber"
                value={formData.licenseNumber}
                onChange={handleChange}
                placeholder="e.g., DL123456789"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="licenseExpiryDate" className="block text-sm font-medium text-gray-700 mb-1">
                License Expiry Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                id="licenseExpiryDate"
                name="licenseExpiryDate"
                value={formData.licenseExpiryDate}
                onChange={handleChange}
                min={getTodayDate()}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <p className="mt-1 text-xs text-gray-500">Must be valid through booking period</p>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Creating Booking..." : "Create Booking"}
        </button>
      </form>

      {error && (
        <div className="mt-6 bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
          <p className="font-medium">❌ Booking Failed</p>
          <p className="text-sm mt-1">{error}</p>
        </div>
      )}

      {success && (
        <div className="mt-6 bg-green-50 border border-green-200 text-green-800 px-4 py-4 rounded-lg">
          <p className="font-medium text-lg mb-2">✅ Booking Created Successfully!</p>
          <div className="text-sm space-y-1">
            <p><span className="font-medium">Booking ID:</span> {success.id}</p>
            <p><span className="font-medium">User ID:</span> {success.userId}</p>
            <p><span className="font-medium">Car ID:</span> {success.carId}</p>
            <p><span className="font-medium">Period:</span> {new Date(success.startDate).toLocaleDateString()} - {new Date(success.endDate).toLocaleDateString()}</p>
            <p className="text-lg font-bold text-green-900 mt-2">
              Total Price: €{success.totalPrice.toFixed(2)}
            </p>
          </div>
        </div>
      )}

      <div className="mt-6 bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded-lg">
        <p className="font-medium text-sm">ℹ️ Business Rules</p>
        <ul className="text-xs mt-2 space-y-1 list-disc list-inside">
          <li>You can only have one booking on the same dates</li>
          <li>Your driving license must be valid through the entire booking period</li>
          <li>Car must have available stock (stock counter doesn't reflect date-specific bookings in MVP)</li>
        </ul>
      </div>
    </div>
  );
}


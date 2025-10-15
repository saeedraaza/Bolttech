"use client";

import { useState } from "react";
import CarAvailability from "@/components/CarAvailability";
import BookingForm from "@/components/BookingForm";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"availability" | "booking">("availability");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome to Barcelona Car Rental
        </h2>
        <p className="text-gray-600">
          Find your perfect car and book in seconds
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-lg shadow-sm border mb-6">
        <div className="flex border-b">
          <button
            onClick={() => setActiveTab("availability")}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
              activeTab === "availability"
                ? "border-b-2 border-primary-600 text-primary-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            🚗 Browse Available Cars
          </button>
          <button
            onClick={() => setActiveTab("booking")}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
              activeTab === "booking"
                ? "border-b-2 border-primary-600 text-primary-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            📝 Create Booking
          </button>
        </div>

        <div className="p-6">
          {activeTab === "availability" && <CarAvailability />}
          {activeTab === "booking" && <BookingForm />}
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="text-2xl mb-2">🏖️</div>
          <h3 className="font-semibold text-gray-900 mb-1">Seasonal Pricing</h3>
          <p className="text-sm text-gray-600">
            Peak, mid, and off-season rates automatically calculated
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="text-2xl mb-2">✅</div>
          <h3 className="font-semibold text-gray-900 mb-1">Instant Availability</h3>
          <p className="text-sm text-gray-600">
            Real-time stock and pricing for your dates
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="text-2xl mb-2">🔒</div>
          <h3 className="font-semibold text-gray-900 mb-1">Conflict Protection</h3>
          <p className="text-sm text-gray-600">
            Automatic duplicate booking prevention
          </p>
        </div>
      </div>
    </div>
  );
}


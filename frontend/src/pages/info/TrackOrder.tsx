// pages/info/TrackOrder.tsx
import React, { useState } from "react";
import Container from "../../components/layout/Container";
import { Link } from "react-router-dom";
import { 
  MagnifyingGlassIcon, 
  TruckIcon, 
  CheckCircleIcon,
  ClockIcon,
  MapPinIcon,
  PhoneXMarkIcon
} from '@heroicons/react/24/outline';

const TrackOrder: React.FC = () => {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [tracking, setTracking] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTracking(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-800 text-white py-20">
        <Container>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Track Your Order</h1>
          <p className="text-xl text-blue-100">Enter your order details to check status</p>
        </Container>
      </div>

      <Container className="py-16">
        <div className="max-w-3xl mx-auto">
          {!tracking ? (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Order Number
                  </label>
                  <div className="relative">
                    <PhoneXMarkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={orderNumber}
                      onChange={(e) => setOrderNumber(e.target.value)}
                      placeholder="e.g., ORD-123456"
                      className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4 rounded-xl font-semibold hover:shadow-xl hover:shadow-blue-500/30 transition-all flex items-center justify-center gap-2"
                >
                  <MagnifyingGlassIcon className="w-5 h-5" />
                  Track Order
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-gray-500">
                  Don't have an order number?{' '}
                  <Link to="/contact" className="text-blue-600 hover:underline">
                    Contact Support
                  </Link>
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Order Status */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold">Order #{orderNumber}</h2>
                  <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                    In Transit
                  </span>
                </div>

                {/* Progress Tracker */}
                <div className="relative mb-8">
                  <div className="absolute top-5 left-0 w-full h-1 bg-gray-200"></div>
                  <div className="absolute top-5 left-0 w-3/4 h-1 bg-green-500"></div>
                  <div className="flex justify-between relative">
                    <div className="text-center">
                      <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-2">
                        <CheckCircleIcon className="w-5 h-5" />
                      </div>
                      <p className="text-sm font-medium">Ordered</p>
                      <p className="text-xs text-gray-500">Feb 10</p>
                    </div>
                    <div className="text-center">
                      <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-2">
                        <CheckCircleIcon className="w-5 h-5" />
                      </div>
                      <p className="text-sm font-medium">Confirmed</p>
                      <p className="text-xs text-gray-500">Feb 10</p>
                    </div>
                    <div className="text-center">
                      <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-2">
                        <TruckIcon className="w-5 h-5" />
                      </div>
                      <p className="text-sm font-medium">Shipped</p>
                      <p className="text-xs text-gray-500">Feb 11</p>
                    </div>
                    <div className="text-center">
                      <div className="w-10 h-10 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center mx-auto mb-2">
                        <MapPinIcon className="w-5 h-5" />
                      </div>
                      <p className="text-sm font-medium">Delivered</p>
                      <p className="text-xs text-gray-500">Expected Feb 15</p>
                    </div>
                  </div>
                </div>

                {/* Tracking Details */}
                <div className="space-y-4">
                  <h3 className="font-semibold">Tracking Updates</h3>
                  <div className="space-y-3">
                    <div className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-2 h-2 mt-2 bg-green-500 rounded-full"></div>
                      <div>
                        <p className="font-medium">Package departed from sorting facility</p>
                        <p className="text-sm text-gray-500">Chicago, IL • Feb 12, 2026 • 10:30 AM</p>
                      </div>
                    </div>
                    <div className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-2 h-2 mt-2 bg-green-500 rounded-full"></div>
                      <div>
                        <p className="font-medium">Package arrived at sorting facility</p>
                        <p className="text-sm text-gray-500">Chicago, IL • Feb 12, 2026 • 8:15 AM</p>
                      </div>
                    </div>
                    <div className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-2 h-2 mt-2 bg-green-500 rounded-full"></div>
                      <div>
                        <p className="font-medium">Package in transit</p>
                        <p className="text-sm text-gray-500">Feb 11, 2026 • 3:45 PM</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Tracking Number:</strong> 1Z999AA10123456784
                  </p>
                </div>

                <button
                  onClick={() => setTracking(false)}
                  className="mt-6 text-blue-600 hover:text-blue-700 font-medium"
                >
                  Track Another Order
                </button>
              </div>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
};

export default TrackOrder;
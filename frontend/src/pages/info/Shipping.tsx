// pages/info/Shipping.tsx
import React from "react";
import Container from "../../components/layout/Container";
import { Truck, Clock, Globe, Package } from 'lucide-react';

const Shipping: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-800 text-white py-20">
        <Container>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Shipping Information</h1>
          <p className="text-xl text-blue-100">Fast, reliable delivery worldwide</p>
        </Container>
      </div>

      <Container className="py-16">
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <Truck className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">Standard Shipping</h3>
            <p className="text-gray-600 mb-2">Delivery in 5-7 business days</p>
            <p className="text-lg font-semibold">$5.99 or FREE over $100</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <Clock className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">Express Shipping</h3>
            <p className="text-gray-600 mb-2">Delivery in 2-3 business days</p>
            <p className="text-lg font-semibold">$12.99</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <Package className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">Next Day Delivery</h3>
            <p className="text-gray-600 mb-2">Delivery next business day</p>
            <p className="text-lg font-semibold">$24.99</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <Globe className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">International Shipping</h3>
            <p className="text-gray-600 mb-2">Delivery in 7-14 business days</p>
            <p className="text-lg font-semibold">Calculated at checkout</p>
          </div>
        </div>

        <div className="prose max-w-none">
          <h2>Shipping Policy</h2>
          <p>All orders are processed within 24 hours. You'll receive a confirmation email with tracking information once your order ships.</p>
          
          <h3>Free Shipping</h3>
          <p>Free standard shipping is available on all domestic orders over $100. No promo code needed.</p>
          
          <h3>Tracking Your Order</h3>
          <p>Track your order through your account dashboard or use the tracking link in your shipping confirmation email.</p>
          
          <h3>Shipping Restrictions</h3>
          <p>Some items may have shipping restrictions due to size, weight, or regulations. These will be noted on the product page.</p>
        </div>
      </Container>
    </div>
  );
};

export default Shipping;
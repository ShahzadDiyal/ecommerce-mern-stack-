// pages/info/Returns.tsx
import React from "react";
import Container from "../../components/layout/Container";
import { Link } from "react-router-dom";
import { ArrowPathIcon, CheckCircleIcon, ClockIcon, CreditCardIcon } from '@heroicons/react/24/outline';

const Returns: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-800 text-white py-20">
        <Container>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Returns & Exchanges</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Hassle-free returns within 30 days of purchase
          </p>
        </Container>
      </div>

      <Container className="py-16">
        <div className="max-w-4xl mx-auto">
          {/* Policy Overview */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">Our Return Policy</h2>
            <p className="text-gray-600 mb-4">
              We want you to be completely satisfied with your purchase. If you're not happy with your order, 
              we offer a straightforward return and exchange policy.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ClockIcon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">30-Day Returns</h3>
                <p className="text-sm text-gray-500">Return within 30 days of delivery</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ArrowPathIcon className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2">Free Exchanges</h3>
                <p className="text-sm text-gray-500">Exchange for different size/color</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CreditCardIcon className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="font-semibold mb-2">Full Refund</h3>
                <p className="text-sm text-gray-500">Money back in original payment</p>
              </div>
            </div>
          </div>

          {/* Return Conditions */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">Return Conditions</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircleIcon className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Item must be unused</h3>
                  <p className="text-gray-600">Products should be in original condition with all tags attached</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircleIcon className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Original packaging</h3>
                  <p className="text-gray-600">Return items in their original packaging when possible</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircleIcon className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Proof of purchase</h3>
                  <p className="text-gray-600">Include order number or receipt with your return</p>
                </div>
              </div>
            </div>
          </div>

          {/* Non-Returnable Items */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold mb-4">Non-Returnable Items</h2>
            <div className="bg-gray-50 p-6 rounded-xl">
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>Gift cards</li>
                <li>Personalized items</li>
                <li>Intimate apparel (for hygiene reasons)</li>
                <li>Final sale items (marked as such)</li>
                <li>Digital downloads</li>
              </ul>
            </div>
          </div>

          {/* How to Return */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6">How to Return an Item</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
                <div>
                  <h3 className="font-semibold mb-1">Login to Your Account</h3>
                  <p className="text-gray-600">Go to your orders page and select the item you wish to return</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
                <div>
                  <h3 className="font-semibold mb-1">Print Return Label</h3>
                  <p className="text-gray-600">Generate and print a free return shipping label</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
                <div>
                  <h3 className="font-semibold mb-1">Pack Your Item</h3>
                  <p className="text-gray-600">Securely pack the item in its original packaging</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">4</div>
                <div>
                  <h3 className="font-semibold mb-1">Drop Off</h3>
                  <p className="text-gray-600">Drop the package at any authorized shipping location</p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-blue-50 rounded-lg">
              <p className="text-blue-800">
                <strong>Note:</strong> Refunds are processed within 5-7 business days after we receive your return.
                You'll receive an email confirmation once your refund is issued.
              </p>
            </div>

            <div className="mt-8 text-center">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Need Help? Contact Support
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Returns;
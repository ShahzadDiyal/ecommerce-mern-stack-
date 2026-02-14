// pages/info/Privacy.tsx
import React from "react";
import Container from "../../components/layout/Container";
import { ShieldCheckIcon, LockClosedIcon, EyeIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

const Privacy: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-800 text-white py-20">
        <Container>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-xl text-blue-100">Last updated: January 1, 2026</p>
        </Container>
      </div>

      <Container className="py-16">
        <div className="max-w-4xl mx-auto">
          {/* Privacy Highlights */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <ShieldCheckIcon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Data Protection</h3>
              <p className="text-sm text-gray-500">Your data is encrypted and secure</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <LockClosedIcon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Never Shared</h3>
              <p className="text-sm text-gray-500">We never sell your information</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <EyeIcon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Full Control</h3>
              <p className="text-sm text-gray-500">Access and manage your data</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 prose max-w-none">
            <h2>Information We Collect</h2>
            <p>
              We collect information you provide directly to us, such as when you create an account, 
              make a purchase, or contact customer support. This may include:
            </p>
            <ul>
              <li>Name and contact information (email, phone number, shipping address)</li>
              <li>Payment information (processed securely by our payment partners)</li>
              <li>Order history and preferences</li>
              <li>Communications with us</li>
            </ul>

            <h2>How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Process your orders and payments</li>
              <li>Communicate about your orders and provide customer support</li>
              <li>Send promotional offers (with your consent)</li>
              <li>Improve our products and services</li>
              <li>Prevent fraud and enhance security</li>
            </ul>

            <h2>Information Sharing</h2>
            <p>
              We do not sell, trade, or rent your personal information to third parties. We may share 
              information with:
            </p>
            <ul>
              <li>Service providers who assist in operating our business (shipping, payment processing)</li>
              <li>Legal authorities when required by law</li>
              <li>Business partners with your consent</li>
            </ul>

            <h2>Data Security</h2>
            <p>
              We implement industry-standard security measures to protect your personal information. 
              All payment transactions are encrypted using SSL technology and processed through 
              PCI-compliant payment gateways.
            </p>

            <h2>Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Access your personal information</li>
              <li>Correct inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Opt-out of marketing communications</li>
              <li>Export your data</li>
            </ul>

            <h2>Cookies</h2>
            <p>
              We use cookies to enhance your browsing experience, analyze site traffic, and personalize 
              content. You can control cookie settings through your browser preferences.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us at:
              <br />
              Email: privacy@marketplace.com
              <br />
              Phone: +1 (555) 123-4567
            </p>

            <div className="mt-8 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">
                This policy was last updated on January 1, 2026. We reserve the right to modify this 
                policy at any time. Changes will be posted on this page.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Privacy;
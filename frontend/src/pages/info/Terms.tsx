// pages/info/Terms.tsx
import React from "react";
import Container from "../../components/layout/Container";
import { DocumentTextIcon, ScaleIcon, BanknotesIcon, ShoppingBagIcon } from '@heroicons/react/24/outline';

const Terms: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-800 text-white py-20">
        <Container>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms of Service</h1>
          <p className="text-xl text-blue-100">Last updated: January 1, 2026</p>
        </Container>
      </div>

      <Container className="py-16">
        <div className="max-w-4xl mx-auto">
          {/* Key Terms Summary */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center gap-4 mb-3">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <ShoppingBagIcon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold">Shopping & Orders</h3>
              </div>
              <p className="text-sm text-gray-600">Clear policies on placing and managing orders</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center gap-4 mb-3">
                <div className="p-3 bg-green-100 rounded-lg">
                  <BanknotesIcon className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="font-semibold">Payments & Pricing</h3>
              </div>
              <p className="text-sm text-gray-600">Transparent pricing and payment terms</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center gap-4 mb-3">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <ScaleIcon className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-semibold">Legal Compliance</h3>
              </div>
              <p className="text-sm text-gray-600">Your rights and responsibilities</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center gap-4 mb-3">
                <div className="p-3 bg-orange-100 rounded-lg">
                  <DocumentTextIcon className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="font-semibold">User Agreement</h3>
              </div>
              <p className="text-sm text-gray-600">Terms you agree to when using our service</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 prose max-w-none">
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing or using Marketplace, you agree to be bound by these Terms of Service. 
              If you do not agree to all terms, please do not use our services.
            </p>

            <h2>2. Account Registration</h2>
            <p>When creating an account, you agree to:</p>
            <ul>
              <li>Provide accurate and complete information</li>
              <li>Maintain the security of your account</li>
              <li>Promptly update information if it changes</li>
              <li>Accept responsibility for all activities under your account</li>
            </ul>

            <h2>3. Orders and Payments</h2>
            <h3>3.1 Pricing</h3>
            <p>
              All prices are listed in USD and do not include applicable taxes or shipping costs 
              unless stated otherwise. We reserve the right to modify prices at any time.
            </p>

            <h3>3.2 Order Acceptance</h3>
            <p>
              We reserve the right to refuse or cancel any order for reasons including but not 
              limited to: product availability, errors in pricing, or suspected fraud.
            </p>

            <h3>3.3 Payment</h3>
            <p>
              Payment must be received before order processing. By providing payment information, 
              you represent that you are authorized to use the payment method.
            </p>

            <h2>4. Shipping and Delivery</h2>
            <p>
              Shipping times are estimates and not guaranteed. Risk of loss passes to you upon 
              delivery. See our Shipping Policy for detailed information.
            </p>

            <h2>5. Returns and Refunds</h2>
            <p>
              Our 30-day return policy applies to most items. See our Returns Policy for complete 
              details on eligibility and process.
            </p>

            <h2>6. User Conduct</h2>
            <p>You agree not to:</p>
            <ul>
              <li>Violate any laws or regulations</li>
              <li>Infringe on intellectual property rights</li>
              <li>Transmit harmful code or materials</li>
              <li>Interfere with site operations</li>
              <li>Impersonate others</li>
            </ul>

            <h2>7. Intellectual Property</h2>
            <p>
              All content on Marketplace, including logos, designs, text, and images, is our property 
              or used with permission and protected by copyright and trademark laws.
            </p>

            <h2>8. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, Marketplace shall not be liable for any 
              indirect, incidental, special, or consequential damages arising from your use of 
              our services.
            </p>

            <h2>9. Indemnification</h2>
            <p>
              You agree to indemnify and hold Marketplace harmless from any claims arising from 
              your violation of these terms or your use of our services.
            </p>

            <h2>10. Termination</h2>
            <p>
              We reserve the right to terminate or suspend accounts for violations of these terms 
              or for any other reason at our discretion.
            </p>

            <h2>11. Changes to Terms</h2>
            <p>
              We may modify these terms at any time. Continued use of our services after changes 
              constitutes acceptance of the modified terms.
            </p>

            <h2>12. Governing Law</h2>
            <p>
              These terms shall be governed by the laws of the United States without regard to 
              its conflict of law provisions.
            </p>

            <h2>13. Contact Information</h2>
            <p>
              For questions about these Terms, contact us at:
              <br />
              Email: legal@marketplace.com
              <br />
              Address: 123 Commerce St, New York, NY 10001
            </p>

            <div className="mt-8 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">
                By using Marketplace, you acknowledge that you have read and understood these 
                Terms of Service.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Terms;
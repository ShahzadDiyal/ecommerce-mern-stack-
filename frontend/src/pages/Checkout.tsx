import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import { OrderContext } from "../context/OrderContext";
import Container from "../components/layout/Container";
import { 
  CreditCardIcon, 
  TruckIcon, 
  MapPinIcon,
  ChevronRightIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const cartCtx = useContext(CartContext);
  const authCtx = useContext(AuthContext);
  const orderCtx = useContext(OrderContext);
  
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "USA",
    paymentMethod: "credit_card",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: ""
  });

  const [shippingMethod, setShippingMethod] = useState({
    name: "Standard Shipping",
    price: 5.99,
    time: "5-7 business days"
  });

  // Check if user is logged in
  useEffect(() => {
    if (!authCtx?.user) {
      navigate("/login?redirect=checkout");
    } else {
      // Pre-fill user data
      setFormData(prev => ({
        ...prev,
        email: authCtx.user?.email || "",
        firstName: authCtx.user?.name?.split(" ")[0] || "",
        lastName: authCtx.user?.name?.split(" ").slice(1).join(" ") || "",
        address: authCtx.user?.address?.street || "",
        city: authCtx.user?.address?.city || "",
        state: authCtx.user?.address?.state || "",
        zipCode: authCtx.user?.address?.zipCode || "",
        country: authCtx.user?.address?.country || "USA"
      }));
    }
  }, [authCtx?.user]);

  // Redirect if cart is empty
  useEffect(() => {
    if (cartCtx?.cartItems.length === 0) {
      navigate("/cart");
    }
  }, [cartCtx?.cartItems]);

  if (!cartCtx || !authCtx || !orderCtx) return null;

  const subtotal = cartCtx.subtotal;
  const shippingPrice = shippingMethod.price;
  const taxPrice = subtotal * 0.1; // 10% tax
  const totalPrice = subtotal + shippingPrice + taxPrice;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Place order
      try {
        setLoading(true);
        
        const orderItems = cartCtx.cartItems.map(item => ({
          product: item._id,
          name: item.name,
          price: item.price,
          image: item.image,
          qty: item.qty
        }));

        const orderData = {
          orderItems,
          shippingAddress: {
            address: formData.address,
            city: formData.city,
            state: formData.state,
            zipCode: formData.zipCode,
            country: formData.country
          },
          paymentMethod: formData.paymentMethod,
          subtotal,
          taxPrice,
          shippingPrice,
          totalPrice
        };

        const order = await orderCtx.createOrder(orderData);
        
        if (order) {
          setOrderId(order._id);
          setOrderComplete(true);
          cartCtx.clearCart();
        }
      } catch (error) {
        console.error("Error creating order:", error);
        alert("Failed to place order. Please try again.");
      } finally {
        setLoading(false);
      }
    }
  };

  if (orderComplete) {
    return (
      <Container className="py-16">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-green-100 rounded-full p-4 w-20 h-20 mx-auto flex items-center justify-center mb-6">
            <CheckCircleIcon className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold mb-4">Thank You for Your Order!</h1>
          <p className="text-gray-600 mb-2">
            Your order has been placed successfully.
          </p>
          <p className="text-gray-600 mb-8">
            Order ID: <span className="font-medium">#{orderId?.slice(-8).toUpperCase()}</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate(`/order/${orderId}`)}
              className="px-8 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              View Order
            </button>
            <button
              onClick={() => navigate("/products")}
              className="px-8 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-8 lg:py-12">
      <div className="max-w-4xl mx-auto">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[
              { number: 1, name: "Information", icon: MapPinIcon },
              { number: 2, name: "Shipping", icon: TruckIcon },
              { number: 3, name: "Payment", icon: CreditCardIcon },
            ].map((s, i) => (
              <React.Fragment key={s.number}>
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      step >= s.number
                        ? "bg-black text-white"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    <s.icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm mt-2 hidden sm:block">{s.name}</span>
                </div>
                {i < 2 && (
                  <ChevronRightIcon className="w-5 h-5 text-gray-400" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Checkout Form */}
        <div className="bg-white rounded-2xl shadow-sm p-6 lg:p-8">
          <h2 className="text-2xl font-bold mb-6">
            {step === 1 && "Contact Information"}
            {step === 2 && "Shipping Method"}
            {step === 3 && "Payment Details"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {step === 1 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                    placeholder="you@example.com"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                    placeholder="Street address"
                  />
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      State *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ZIP Code *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.zipCode}
                      onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Country *
                  </label>
                  <select
                    required
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                  >
                    <option value="USA">United States</option>
                    <option value="Canada">Canada</option>
                    <option value="UK">United Kingdom</option>
                    <option value="Australia">Australia</option>
                  </select>
                </div>
              </>
            )}

            {step === 2 && (
              <div className="space-y-4">
                {[
                  { name: "Standard Shipping", price: 5.99, time: "5-7 business days" },
                  { name: "Express Shipping", price: 12.99, time: "2-3 business days" },
                  { name: "Next Day Delivery", price: 24.99, time: "1 business day" },
                ].map((method) => (
                  <label
                    key={method.name}
                    className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-all ${
                      shippingMethod.name === method.name
                        ? 'border-black bg-gray-50'
                        : 'hover:border-gray-400'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <input
                        type="radio"
                        name="shipping"
                        checked={shippingMethod.name === method.name}
                        onChange={() => setShippingMethod(method)}
                        className="w-4 h-4 text-black focus:ring-black"
                      />
                      <div>
                        <p className="font-medium">{method.name}</p>
                        <p className="text-sm text-gray-600">{method.time}</p>
                      </div>
                    </div>
                    <span className="font-medium">${method.price.toFixed(2)}</span>
                  </label>
                ))}
              </div>
            )}

            {step === 3 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Payment Method
                  </label>
                  <div className="space-y-3">
                    {['credit_card', 'paypal', 'stripe'].map((method) => (
                      <label
                        key={method}
                        className={`flex items-center gap-4 p-4 border rounded-lg cursor-pointer ${
                          formData.paymentMethod === method
                            ? 'border-black bg-gray-50'
                            : 'hover:border-gray-400'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method}
                          checked={formData.paymentMethod === method}
                          onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                          className="w-4 h-4 text-black focus:ring-black"
                        />
                        <span className="font-medium capitalize">
                          {method.replace('_', ' ')}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {formData.paymentMethod === 'credit_card' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Card Number *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.cardNumber}
                        onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                        placeholder="1234 5678 9012 3456"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Name on Card *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.cardName}
                        onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Expiry Date *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.expiry}
                          onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                          placeholder="MM/YY"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          CVV *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.cvv}
                          onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                          placeholder="123"
                        />
                      </div>
                    </div>
                  </>
                )}
              </>
            )}

            {/* Order Summary */}
            <div className="border-t pt-6 mt-6">
              <h3 className="font-semibold mb-4">Order Summary</h3>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal ({cartCtx.cartItems.length} items)</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium">${shippingPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-medium">${taxPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-2 border-t">
                  <span>Total</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-4">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Back
                </button>
              )}
              <button
                type="submit"
                disabled={loading}
                className={`px-8 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50 ${
                  step === 1 ? 'ml-auto' : ''
                }`}
              >
                {loading ? 'Processing...' : step === 3 ? 'Place Order' : 'Continue'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Container>
  );
};

export default Checkout;
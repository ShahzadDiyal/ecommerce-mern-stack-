// pages/Cart.tsx
import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import Container from "../components/layout/Container";
import { Link } from "react-router-dom";
import { TrashIcon, ShoppingBagIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';

const Cart: React.FC = () => {
  const cartCtx = useContext(CartContext);
  const [couponCode, setCouponCode] = useState("");

  if (!cartCtx) return null;

  // Add updateQuantity method if it doesn't exist in your context
  const updateQuantity = (id: string, newQty: number) => {
    const item = cartCtx.cartItems.find(item => item._id === id);
    if (item) {
      if (newQty < 1) {
        cartCtx.removeFromCart(id);
      } else {
        // If your context doesn't have updateQuantity, use addToCart with new quantity
        cartCtx.addToCart({ ...item, qty: newQty });
      }
    }
  };

  const subtotal = cartCtx.cartItems.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );
  const shipping = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  if (cartCtx.cartItems.length === 0) {
    return (
      <Container className="py-16">
        <div className="text-center max-w-md mx-auto">
          <div className="bg-gray-100 rounded-full p-8 w-32 h-32 mx-auto flex items-center justify-center">
            <ShoppingBagIcon className="w-16 h-16 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold mt-8 mb-4">Your cart is empty</h2>
          <p className="text-gray-600 mb-8">
            Looks like you haven't added anything to your cart yet.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center justify-center px-8 py-4 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      
      <div className="lg:grid lg:grid-cols-3 lg:gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartCtx.cartItems.map((item) => (
            <div
              key={item._id}
              className="flex flex-col sm:flex-row gap-4 bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Product Image */}
              <Link to={`/product/${item._id}`} className="sm:w-32 h-32">
                <img
                  src={item.image || 'https://via.placeholder.com/150'}
                  alt={item.name}
                  className="w-full h-full object-cover rounded-lg"
                />
              </Link>

              {/* Product Details */}
              <div className="flex-1 flex flex-col sm:flex-row justify-between">
                <div>
                  <Link to={`/product/${item._id}`}>
                    <h3 className="font-semibold text-lg hover:text-gray-600 transition-colors">
                      {item.name}
                    </h3>
                  </Link>
                  <p className="text-2xl font-bold mt-2">${item.price}</p>
                </div>

                {/* Quantity and Remove */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between mt-4 sm:mt-0">
                  <div className="flex items-center border rounded-lg">
                    <button
                      onClick={() => updateQuantity(item._id, item.qty - 1)}
                      className="px-3 py-1 hover:bg-gray-100 transition-colors text-lg"
                    >
                      -
                    </button>
                    <span className="px-3 py-1 border-x">{item.qty}</span>
                    <button
                      onClick={() => updateQuantity(item._id, item.qty + 1)}
                      className="px-3 py-1 hover:bg-gray-100 transition-colors text-lg"
                    >
                      +
                    </button>
                  </div>
                  
                  <button
                    onClick={() => cartCtx.removeFromCart(item._id)}
                    className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors ml-4 sm:ml-0 sm:mt-2"
                  >
                    <TrashIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          <Link
            to="/products"
            className="inline-flex items-center text-gray-600 hover:text-black transition-colors mt-4"
          >
            <ArrowLeftIcon className="w-4 h-4 mr-2" />
            Continue Shopping
          </Link>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1 mt-8 lg:mt-0">
          <div className="bg-gray-50 rounded-2xl p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium">
                  {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span className="font-medium">${tax.toFixed(2)}</span>
              </div>
              
              <div className="border-t pt-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Coupon Code */}
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Have a coupon?
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Enter code"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                  />
                  <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">
                    Apply
                  </button>
                </div>
              </div>

              <Link
                to="/checkout"
                className="block w-full bg-black text-white text-center px-6 py-4 rounded-lg font-medium hover:bg-gray-800 transition-colors mt-6"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Cart;
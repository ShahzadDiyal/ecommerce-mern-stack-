// pages/Cart.tsx
import React, { useContext, useState, useCallback } from "react";
import { CartContext } from "../context/CartContext";
import Container from "../components/layout/Container";
import { Link, useNavigate } from "react-router-dom";
import { 
  TrashIcon, 
  ShoppingBagIcon, 
  ArrowLeftIcon,
  MinusIcon,
  PlusIcon,
  ShieldCheckIcon,
  TruckIcon,
  CreditCardIcon
} from '@heroicons/react/24/outline';

const Cart: React.FC = () => {
  const cartCtx = useContext(CartContext);
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  if (!cartCtx) return null;

  // Debounce function to prevent multiple clicks
 

  const updateQuantity = useCallback(async (id: string, newQty: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (updatingId === id) return; // Prevent multiple updates
    
    if (newQty < 1) {
      cartCtx.removeFromCart(id);
      return;
    }
    
    setUpdatingId(id);
    try {
      const item = cartCtx.cartItems.find(item => item._id === id);
      if (item) {
        cartCtx.addToCart({ ...item, qty: newQty });
      }
    } catch (error) {
      console.error('Error updating quantity:', error);
    } finally {
      setTimeout(() => setUpdatingId(null), 300); // Add delay to prevent rapid clicks
    }
  }, [cartCtx, updatingId]);

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === "SAVE10") {
      setCouponDiscount(10);
      setCouponApplied(true);
    } else if (couponCode.toUpperCase() === "SAVE20") {
      setCouponDiscount(20);
      setCouponApplied(true);
    } else {
      alert("Invalid coupon code");
    }
  };

  const subtotal = cartCtx.cartItems.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );
  
  const discount = (subtotal * couponDiscount) / 100;
  const shipping = subtotal - discount > 100 ? 0 : 10;
  const tax = (subtotal - discount) * 0.1;
  const total = subtotal - discount + shipping + tax;

  if (cartCtx.cartItems.length === 0) {
    return (
      <Container className="py-16 min-h-[60vh]">
        <div className="text-center max-w-md mx-auto">
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-full p-8 w-40 h-40 mx-auto flex items-center justify-center mb-8">
            <ShoppingBagIcon className="w-20 h-20 text-gray-400" />
          </div>
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Your cart is empty
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            Looks like you haven't added anything to your cart yet. 
            Explore our products and find something you'll love!
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center px-8 py-4 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-all duration-300 hover:shadow-lg hover:scale-105 group"
          >
            Start Shopping
            <ArrowLeftIcon className="w-5 h-5 ml-2 rotate-180 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-8 lg:py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
          Shopping Cart
        </h1>
        <p className="text-gray-600">
          {cartCtx.cartItems.length} {cartCtx.cartItems.length === 1 ? 'item' : 'items'} in your cart
        </p>
      </div>
      
      <div className="lg:grid lg:grid-cols-3 lg:gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartCtx.cartItems.map((item) => (
            <div
              key={item._id}
              className="group bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-gray-200"
            >
              <div className="flex flex-col sm:flex-row gap-6">
                {/* Product Image */}
                <Link to={`/product/${item._id}`} className="sm:w-32 h-32 flex-shrink-0">
                  <div className="w-full h-full rounded-xl overflow-hidden bg-gray-100">
                    <img
                      src={item.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop'}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop';
                      }}
                    />
                  </div>
                </Link>

                {/* Product Details */}
                <div className="flex-1 flex flex-col sm:flex-row justify-between gap-4">
                  <div className="flex-1">
                    <Link to={`/product/${item._id}`}>
                      <h3 className="font-semibold text-lg hover:text-gray-600 transition-colors line-clamp-2">
                        {item.name}
                      </h3>
                    </Link>
                    <p className="text-sm text-gray-500 mt-1">SKU: {item._id.slice(-8).toUpperCase()}</p>
                    <div className="mt-2">
                      <span className="text-2xl font-bold text-gray-900">${item.price.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Quantity and Remove */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-4">
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                      <button
                        onClick={(e) => updateQuantity(item._id, item.qty - 1, e)}
                        disabled={updatingId === item._id}
                        className="px-3 py-2 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <MinusIcon className="w-4 h-4" />
                      </button>
                      <span className="px-4 py-2 border-x border-gray-200 font-medium min-w-[50px] text-center">
                        {updatingId === item._id ? (
                          <div className="w-5 h-5 border-2 border-gray-300 border-t-black rounded-full animate-spin mx-auto"></div>
                        ) : (
                          item.qty
                        )}
                      </span>
                      <button
                        onClick={(e) => updateQuantity(item._id, item.qty + 1, e)}
                        disabled={updatingId === item._id}
                        className="px-3 py-2 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <PlusIcon className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <button
                      onClick={() => cartCtx.removeFromCart(item._id)}
                      className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-all hover:scale-110"
                      title="Remove item"
                    >
                      <TrashIcon className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Continue Shopping Link */}
          <Link
            to="/products"
            className="inline-flex items-center text-gray-600 hover:text-black transition-all group mt-6"
          >
            <ArrowLeftIcon className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Continue Shopping
          </Link>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1 mt-8 lg:mt-0">
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 sticky top-24 border border-gray-200 shadow-lg">
            <h2 className="text-xl font-bold mb-6 flex items-center">
              <ShoppingBagIcon className="w-5 h-5 mr-2" />
              Order Summary
            </h2>
            
            <div className="space-y-4">
              {/* Subtotal */}
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              
              {/* Discount */}
              {couponApplied && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Discount ({couponDiscount}% off)</span>
                  <span className="font-medium">-${discount.toFixed(2)}</span>
                </div>
              )}
              
              {/* Shipping */}
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 flex items-center">
                  <TruckIcon className="w-4 h-4 mr-1" />
                  Shipping
                </span>
                <span className="font-medium">
                  {shipping === 0 ? (
                    <span className="text-green-600">Free</span>
                  ) : (
                    `$${shipping.toFixed(2)}`
                  )}
                </span>
              </div>
              
              {/* Tax */}
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Estimated Tax</span>
                <span className="font-medium">${tax.toFixed(2)}</span>
              </div>
              
              {/* Total */}
              <div className="border-t pt-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-2xl text-gray-900">${total.toFixed(2)}</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Including VAT</p>
              </div>

              {/* Coupon Code */}
              <div className="mt-6 pt-4 border-t">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Have a coupon?
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Enter code"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-transparent"
                    disabled={couponApplied}
                  />
                  <button
                    onClick={handleApplyCoupon}
                    disabled={couponApplied || !couponCode}
                    className="px-6 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                  >
                    Apply
                  </button>
                </div>
                {couponApplied && (
                  <p className="text-sm text-green-600 mt-2 flex items-center">
                    <ShieldCheckIcon className="w-4 h-4 mr-1" />
                    Coupon applied successfully!
                  </p>
                )}
                <div className="mt-3 text-xs text-gray-500">
                  Try: SAVE10 (10% off) or SAVE20 (20% off)
                </div>
              </div>

              {/* Checkout Button */}
              <button
                 onClick={() => {
    console.log("Navigating...");
    navigate("/checkout");
  }}
                className="w-full bg-black text-white px-6 py-4 rounded-xl font-medium hover:bg-gray-800 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] mt-4 flex items-center justify-center group"
              >
                Proceed to Checkout
                <CreditCardIcon className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Payment Methods */}
              <div className="flex items-center justify-center gap-3 mt-4">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/visa/visa-original.svg" alt="Visa" className="h-6 w-10" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mastercard/mastercard-original.svg" alt="Mastercard" className="h-6 w-10" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/paypal/paypal-original.svg" alt="PayPal" className="h-6 w-10" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Cart;
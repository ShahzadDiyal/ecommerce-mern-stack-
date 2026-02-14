// pages/Cart.tsx
import React, { useContext, useState, useCallback, useEffect } from "react";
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
  CreditCardIcon,
  SparklesIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';

const Cart: React.FC = () => {
  const cartCtx = useContext(CartContext);
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  if (!cartCtx) return null;

  // Scroll to top button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fixed quantity update with proper locking
const updateQuantity = useCallback(async (id: string, newQty: number) => {
  if (newQty < 1) {
    cartCtx.removeFromCart(id);
    return;
  }

  setUpdatingId(id);

  try {
    // Keep your simulated delay if you want
    await new Promise(resolve => setTimeout(resolve, 100));

    // This is the important change
    cartCtx.updateQuantity(id, newQty);

  } catch (error) {
    console.error('Error updating quantity:', error);
    // Optional: show toast / revert UI
  } finally {
    setUpdatingId(null);
  }
}, [cartCtx]);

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

  // Empty Cart State
  if (cartCtx.cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
        <Container className="py-20">
          <div className="max-w-2xl mx-auto text-center">
            {/* Animated Icon */}
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
              <div className="relative w-40 h-40 mx-auto bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full flex items-center justify-center animate-float">
                <ShoppingBagIcon className="w-20 h-20 text-blue-400" />
              </div>
            </div>

            {/* Text Content */}
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Your cart is empty
              </span>
            </h2>
            
            <p className="text-gray-600 mb-8 text-lg max-w-md mx-auto">
              Looks like you haven't added anything to your cart yet. 
              Explore our products and find something you'll love!
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mb-8">
              <div className="text-center p-3 bg-white rounded-xl shadow-sm">
                <div className="text-2xl font-bold text-gray-900">50K+</div>
                <div className="text-xs text-gray-500">Happy Customers</div>
              </div>
              <div className="text-center p-3 bg-white rounded-xl shadow-sm">
                <div className="text-2xl font-bold text-gray-900">10K+</div>
                <div className="text-xs text-gray-500">Products</div>
              </div>
              <div className="text-center p-3 bg-white rounded-xl shadow-sm">
                <div className="text-2xl font-bold text-gray-900">Free</div>
                <div className="text-xs text-gray-500">Shipping</div>
              </div>
            </div>

            {/* CTA Button */}
            <Link
              to="/products"
              className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full font-medium hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105"
            >
              Start Shopping
              <ArrowLeftIcon className="w-5 h-5 ml-2 rotate-180 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Hero Header */}
      <div className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        </div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cdefs%3E%3Cpattern id=\'grid\' width=\'60\' height=\'60\' patternUnits=\'userSpaceOnUse\'%3E%3Cpath d=\'M 60 0 L 0 0 0 60\' fill=\'none\' stroke=\'rgba(255,255,255,0.1)\' stroke-width=\'1\'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'url(%23grid)\'/%3E%3C/svg%3E')] opacity-20"></div>
        
        <Container className="relative py-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              <ShoppingBagIcon className="w-6 h-6" />
            </div>
            <span className="text-sm font-semibold text-white/90 uppercase tracking-wider">Cart</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-2">Shopping Cart</h1>
          <p className="text-blue-100 text-lg">
            {cartCtx.cartItems.length} {cartCtx.cartItems.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </Container>

        {/* Curved Bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path d="M0 60L60 52.5C120 45 240 30 360 22.5C480 15 600 15 720 18.75C840 22.5 960 30 1080 33.75C1200 37.5 1320 37.5 1380 37.5L1440 37.5V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="white" fillOpacity="0.1"/>
          </svg>
        </div>
      </div>

      <Container className="py-8 lg:py-12 -mt-5 relative z-10">
        <div className="lg:grid lg:grid-cols-3 lg:gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartCtx.cartItems.map((item, index) => (
              <div
                key={item._id}
                className="group bg-white rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200 animate-fadeInUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                  {/* Product Image */}
                  <Link to={`/product/${item._id}`} className="sm:w-28 lg:w-32 h-28 lg:h-32 flex-shrink-0 mx-auto sm:mx-0">
                    <div className="w-full h-full rounded-xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 group-hover:shadow-lg transition-all">
                      <img
                        src={item.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop'}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop';
                        }}
                      />
                    </div>
                  </Link>

                  {/* Product Details */}
                  <div className="flex-1 flex flex-col sm:flex-row justify-between gap-4">
                    <div className="text-center sm:text-left">
                      <Link to={`/product/${item._id}`}>
                        <h3 className="font-bold text-lg text-gray-900 hover:text-blue-600 transition-colors line-clamp-2">
                          {item.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-gray-500 mt-1 font-mono">SKU: {item._id.slice(-8).toUpperCase()}</p>
                      <div className="mt-2">
                        <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Quantity and Remove */}
                   <div className="flex sm:flex-col items-center justify-between sm:justify-end gap-4">
  <div className="flex items-center bg-gray-50 rounded-xl p-1">
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        // Don't check updatingId here - let the function handle it
        updateQuantity(item._id, item.qty - 1);
      }}
      disabled={updatingId === item._id}
      className="w-10 h-10 flex items-center justify-center bg-white rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <MinusIcon className="w-4 h-4" />
    </button>
    
    <span className="w-12 text-center font-semibold text-gray-900">
      {updatingId === item._id ? (
        <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
      ) : (
        item.qty
      )}
    </span>
    
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        updateQuantity(item._id, item.qty + 1);
      }}
      disabled={updatingId === item._id}
      className="w-10 h-10 flex items-center justify-center bg-white rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <PlusIcon className="w-4 h-4" />
    </button>
  </div>
  
  <button
    onClick={(e) => {
      e.preventDefault();
      e.stopPropagation();
      cartCtx.removeFromCart(item._id);
    }}
    className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-all hover:scale-105 group/remove"
    title="Remove item"
  >
    <TrashIcon className="w-4 h-4 group-hover/remove:scale-110 transition-transform" />
    <span className="text-sm font-medium hidden sm:inline">Remove</span>
  </button>
</div>
                  </div>
                </div>
              </div>
            ))}

            {/* Continue Shopping Link */}
            <Link
              to="/products"
              className="inline-flex items-center text-gray-600 hover:text-blue-600 transition-all group mt-6 px-4 py-2"
            >
              <ArrowLeftIcon className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1 mt-8 lg:mt-0">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 sticky top-24 border border-gray-200 shadow-xl animate-fadeInUp">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg">
                  <ShoppingBagIcon className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>
              </div>
              
              <div className="space-y-4">
                {/* Cart Items Preview */}
                <div className="max-h-48 overflow-y-auto space-y-2 mb-4 pb-2 border-b border-gray-100">
                  {cartCtx.cartItems.map((item) => (
                    <div key={item._id} className="flex justify-between text-sm">
                      <span className="text-gray-600">
                        {item.name.length > 20 ? item.name.substring(0, 20) + '...' : item.name} 
                        <span className="text-gray-400 ml-1">x{item.qty}</span>
                      </span>
                      <span className="font-medium text-gray-900">${(item.price * item.qty).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                {/* Subtotal */}
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold text-gray-900">${subtotal.toFixed(2)}</span>
                </div>
                
                {/* Discount */}
                {couponApplied && (
                  <div className="flex justify-between text-green-600 bg-green-50 p-2 rounded-lg">
                    <span className="flex items-center gap-1">
                      <SparklesIcon className="w-4 h-4" />
                      Discount ({couponDiscount}% off)
                    </span>
                    <span className="font-semibold">-${discount.toFixed(2)}</span>
                  </div>
                )}
                
                {/* Shipping */}
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 flex items-center gap-1">
                    <TruckIcon className="w-4 h-4" />
                    Shipping
                  </span>
                  <span className="font-semibold">
                    {shipping === 0 ? (
                      <span className="text-green-600 bg-green-50 px-2 py-1 rounded-lg text-sm">Free</span>
                    ) : (
                      `$${shipping.toFixed(2)}`
                    )}
                  </span>
                </div>
                
                {/* Tax */}
                <div className="flex justify-between">
                  <span className="text-gray-600">Estimated Tax</span>
                  <span className="font-semibold text-gray-900">${tax.toFixed(2)}</span>
                </div>
                
                {/* Total */}
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">Total</span>
                    <div className="text-right">
                      <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        ${total.toFixed(2)}
                      </span>
                      <p className="text-xs text-gray-500 mt-1">Including VAT</p>
                    </div>
                  </div>
                </div>

                {/* Coupon Code */}
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Have a coupon?
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Enter code"
                      className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all"
                      disabled={couponApplied}
                    />
                    <button
                      onClick={handleApplyCoupon}
                      disabled={couponApplied || !couponCode}
                      className="px-6 py-3 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-xl hover:from-gray-900 hover:to-black transition-all disabled:opacity-50 disabled:cursor-not-allowed font-medium whitespace-nowrap"
                    >
                      Apply
                    </button>
                  </div>
                  {couponApplied && (
                    <p className="text-sm text-green-600 mt-2 flex items-center gap-1 bg-green-50 p-2 rounded-lg">
                      <ShieldCheckIcon className="w-4 h-4" />
                      Coupon applied successfully! You saved ${discount.toFixed(2)}
                    </p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">SAVE10</span>
                    <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-medium">SAVE20</span>
                  </div>
                </div>

                {/* Checkout Button */}
                <button
                  onClick={() => navigate("/checkout")}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4 rounded-xl font-medium hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 hover:scale-[1.02] mt-4 flex items-center justify-center group"
                >
                  Proceed to Checkout
                  <CreditCardIcon className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>

               

                {/* Security Badge */}
                <div className="flex items-center justify-center gap-2 text-xs text-gray-500 mt-4">
                  <ShieldCheckIcon className="w-4 h-4" />
                  <span>Secure Checkout</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Floating Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-8 right-8 p-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-50 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
      >
        <ChevronRightIcon className="w-5 h-5 -rotate-90" />
      </button>

      {/* Custom Animations */}
      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default Cart;
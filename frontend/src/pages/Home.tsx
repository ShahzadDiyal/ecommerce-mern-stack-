// pages/Home.tsx
import React, { useContext, useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/home/Hero";
import Container from "../components/layout/Container";
import ProductCard from "../components/products/ProductCard";
import { ProductContext } from "../context/ProductContext";
import { 
  ArrowRightIcon, 
  TruckIcon,
  ShieldCheckIcon,
  CurrencyDollarIcon,
  SparklesIcon,
  FireIcon,
  StarIcon,
  EnvelopeIcon,
  ChevronUpIcon
} from '@heroicons/react/24/outline';

const Home: React.FC = () => {
  const productCtx = useContext(ProductContext);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const newsletterRef = useRef<HTMLDivElement>(null);

  // Scroll to top button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!productCtx) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-200 border-t-blue-600"></div>
      </div>
    );
  }

  const { products } = productCtx;
  
  // Get dynamic products
  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 4);
  const newArrivals = [...products].sort((a, b) => 
    new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
  ).slice(0, 4);
  
  // Get unique categories from products
  const categories = products.reduce((acc: any[], product) => {
    if (product.category && !acc.find(c => c.name === product.category.name)) {
      acc.push({
        name: product.category.name,
        image: product.image,
        count: products.filter(p => p.category?.name === product.category?.name).length,
        id: product.category._id,
        slug: product.category.slug || product.category.name.toLowerCase()
      });
    }
    return acc;
  }, []).slice(0, 4);

  const benefits = [
    {
      icon: TruckIcon,
      title: "Free Shipping",
      description: "On orders over $100",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: ShieldCheckIcon,
      title: "Secure Payment",
      description: "100% secure",
      color: "from-indigo-500 to-indigo-600",
      bgColor: "bg-indigo-50"
    },
    {
      icon: CurrencyDollarIcon,
      title: "Money Back",
      description: "30-day guarantee",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      icon: SparklesIcon,
      title: "Premium Quality",
      description: "Best products",
      color: "from-pink-500 to-pink-600",
      bgColor: "bg-pink-50"
    }
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const scrollToNewsletter = () => {
    newsletterRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Hero />
      
      {/* Benefits Bar - Clean & Simple */}
      <div className="bg-white border-b border-gray-100">
        <Container className="py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div 
                  key={index}
                  className="flex items-center gap-4 p-3 rounded-xl hover:shadow-md transition-all duration-300 group cursor-default"
                >
                  <div className={`p-3 rounded-full ${benefit.bgColor} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-5 h-5 text-${benefit.color.split('-')[1]}-600`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{benefit.title}</h3>
                    <p className="text-sm text-gray-500">{benefit.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </div>
      
      {/* Featured Products Section */}
      {featuredProducts.length > 0 && (
        <section className="py-20 bg-gradient-to-b from-white to-gray-50">
          <Container>
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <StarIcon className="w-5 h-5 text-yellow-600" />
                  </div>
                  <span className="text-sm font-semibold text-yellow-600 uppercase tracking-wider">Featured</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Featured Products</h2>
                <p className="text-gray-500 mt-2">Hand-picked just for you</p>
              </div>
              <Link
                to="/products?featured=true"
                className="group flex items-center gap-2 px-6 py-3 text-blue-600 font-medium hover:text-blue-700 transition-colors mt-4 md:mt-0"
              >
                View All Featured
                <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Categories Grid - Enhanced */}
      {categories.length > 0 && (
        <section className="py-20 bg-white">
          <Container>
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full mb-4">
                <SparklesIcon className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-semibold text-blue-600">Categories</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Shop by Category</h2>
              <p className="text-gray-500 max-w-2xl mx-auto">Browse through our curated collection of premium products</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((category, index) => (
                <Link
                  key={index}
                  to={`/products?category=${category.id}`}
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-10"></div>
                  <img 
                    src={category.image || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=800&fit=crop'} 
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                    <h3 className="text-white text-2xl font-bold mb-2">{category.name}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-white/80 text-sm">{category.count} items</span>
                      <span className="inline-flex items-center gap-1 text-sm text-white group-hover:translate-x-1 transition-transform">
                        Shop Now
                        <ArrowRightIcon className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* New Arrivals Section */}
      {newArrivals.length > 0 && (
        <section className="py-20 bg-gray-50">
          <Container>
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <FireIcon className="w-5 h-5 text-red-600" />
                  </div>
                  <span className="text-sm font-semibold text-red-600 uppercase tracking-wider">New</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">New Arrivals</h2>
                <p className="text-gray-500 mt-2">Fresh from the collection</p>
              </div>
              <Link
                to="/products?sort=-createdAt"
                className="group flex items-center gap-2 px-6 py-3 text-blue-600 font-medium hover:text-blue-700 transition-colors mt-4 md:mt-0"
              >
                View All New
                <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {newArrivals.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Newsletter Section - Clean & Professional */}
      <section ref={newsletterRef} className="py-20 bg-gradient-to-br from-gray-900 to-gray-800">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-gray-700/30">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600/20 rounded-full mb-6">
                  <EnvelopeIcon className="w-8 h-8 text-blue-400" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Stay in the Loop</h2>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                  Subscribe to get exclusive offers, new arrivals, and insider-only deals
                </p>
              </div>
              
              {subscribed ? (
                <div className="bg-green-500/20 border border-green-500/30 text-green-400 px-6 py-4 rounded-xl text-center">
                  <span className="text-2xl mr-2">🎉</span>
                  Thanks for subscribing! Check your email for a special discount.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="max-w-lg mx-auto">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="flex-1 px-5 py-3 bg-gray-800/50 text-white rounded-xl border border-gray-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all placeholder-gray-500"
                      required
                    />
                    <button
                      type="submit"
                      className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/25"
                    >
                      Subscribe
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-4 text-center">
                    By subscribing, you agree to our Privacy Policy and consent to receive updates.
                  </p>
                </form>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Floating Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-8 right-8 p-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-50 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
      >
        <ChevronUpIcon className="w-5 h-5" />
      </button>
    </>
  );
};

export default Home;
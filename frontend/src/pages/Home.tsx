// pages/Home.tsx
import React, { useContext, useState } from "react";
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
  StarIcon
} from '@heroicons/react/24/outline';

const Home: React.FC = () => {
  const productCtx = useContext(ProductContext);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  if (!productCtx) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-black"></div>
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
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: ShieldCheckIcon,
      title: "Secure Payment",
      description: "100% secure transactions",
      color: "bg-green-100 text-green-600"
    },
    {
      icon: CurrencyDollarIcon,
      title: "Money Back",
      description: "30-day guarantee",
      color: "bg-purple-100 text-purple-600"
    },
    {
      icon: SparklesIcon,
      title: "Premium Quality",
      description: "Best products only",
      color: "bg-orange-100 text-orange-600"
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

  return (
    <>
      <Hero />
      
      {/* Benefits Bar */}
      <div className="bg-white border-b border-gray-200">
        <Container className="py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div 
                  key={index}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-all cursor-default group"
                >
                  <div className={`p-3 rounded-full ${benefit.color} group-hover:scale-110 transition-transform`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">{benefit.title}</h3>
                    <p className="text-xs text-gray-600">{benefit.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </div>
      
      {/* Featured Products Section */}
      {featuredProducts.length > 0 && (
        <section className="py-16 bg-gradient-to-b from-white to-gray-50">
          <Container>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
              <div className="flex items-center gap-3 mb-4 md:mb-0">
                <div className="p-3 bg-yellow-100 rounded-full">
                  <StarIcon className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
                  <p className="text-gray-600 mt-1">Hand-picked just for you</p>
                </div>
              </div>
              <Link
                to="/products?featured=true"
                className="group flex items-center gap-2 px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-all hover:shadow-lg hover:scale-105 cursor-pointer"
              >
                View All Featured
                <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <div key={product._id} className="cursor-pointer">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Categories Grid */}
      {categories.length > 0 && (
        <section className="py-16 bg-gray-50">
          <Container>
            <div className="flex items-center gap-3 mb-10">
              <div className="p-3 bg-purple-100 rounded-full">
                <SparklesIcon className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Shop by Category</h2>
                <p className="text-gray-600 mt-1">Browse your favorite categories</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((category, index) => (
                <Link
                  key={index}
                  to={`/products?category=${category.slug}`}
                  className="group relative aspect-square overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10"></div>
                  <img 
                    src={category.image || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=800&fit=crop'} 
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                    <h3 className="text-white text-2xl font-bold mb-2">{category.name}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-white/90 text-sm">{category.count} items</span>
                      <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm group-hover:bg-white group-hover:text-black transition-all">
                        Shop Now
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
        <section className="py-16">
          <Container>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
              <div className="flex items-center gap-3 mb-4 md:mb-0">
                <div className="p-3 bg-red-100 rounded-full">
                  <FireIcon className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">New Arrivals</h2>
                  <p className="text-gray-600 mt-1">Fresh from the collection</p>
                </div>
              </div>
              <Link
                to="/products?sort=-createdAt"
                className="group flex items-center gap-2 px-6 py-3 border-2 border-black text-black rounded-full hover:bg-black hover:text-white transition-all hover:shadow-lg hover:scale-105 cursor-pointer"
              >
                View All New
                <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {newArrivals.map((product) => (
                <div key={product._id} className="cursor-pointer">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/20">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Stay in the Loop
              </h2>
              <p className="text-gray-300 mb-8 text-lg">
                Subscribe to get exclusive offers, new arrivals, and insider-only deals
              </p>
              
              {subscribed ? (
                <div className="bg-green-500 text-white px-6 py-4 rounded-xl animate-bounce">
                  🎉 Thanks for subscribing! Check your email for a special discount.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 px-6 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-4 focus:ring-white/30 cursor-text"
                    required
                  />
                  <button
                    type="submit"
                    className="px-8 py-4 bg-white text-gray-900 rounded-xl font-medium hover:bg-gray-100 transition-all hover:scale-105 hover:shadow-xl cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>
              )}

              <p className="text-xs text-gray-400 mt-6">
                By subscribing, you agree to our Privacy Policy and consent to receive updates.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Floating Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 p-4 bg-black text-white rounded-full shadow-lg hover:bg-gray-800 transition-all hover:scale-110 hover:shadow-xl cursor-pointer z-50"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </>
  );
};

export default Home;
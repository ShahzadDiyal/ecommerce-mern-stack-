// pages/Home.tsx
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/home/Hero";
import Container from "../components/layout/Container";
import ProductCard from "../components/products/ProductCard";
import { ProductContext } from "../context/ProductContext";
import { ArrowRightIcon } from '@heroicons/react/24/outline';

const Home: React.FC = () => {
  const productCtx = useContext(ProductContext);
  const featuredProducts = productCtx?.products.slice(0, 4) || [];

  return (
    <>
      <Hero />
      
      {/* Featured Products */}
      <Container className="py-16">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
            <p className="text-gray-600 mt-2">Hand-picked just for you</p>
          </div>
          <Link
            to="/products"
            className="hidden sm:flex items-center text-black hover:text-gray-600 transition-colors group"
          >
            View All
            <ArrowRightIcon className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>

        <div className="text-center sm:hidden mt-8">
          <Link
            to="/products"
            className="inline-flex items-center px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-colors"
          >
            View All Products
            <ArrowRightIcon className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </Container>

      {/* Categories Grid */}
      <section className="bg-gray-50 py-16">
        <Container>
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Electronics', 'Fashion', 'Home', 'Sports'].map((category) => (
              <Link
                key={category}
                to={`/products?category=${category.toLowerCase()}`}
                className="group relative aspect-square overflow-hidden rounded-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10"></div>
                <div className="absolute bottom-4 left-4 z-20">
                  <h3 className="text-white text-xl font-bold">{category}</h3>
                  <p className="text-white/80 text-sm">Shop now →</p>
                </div>
                <div className="w-full h-full bg-gray-300 group-hover:scale-110 transition-transform duration-700"></div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Newsletter */}
      <section className="py-16">
        <Container>
          <div className="bg-gradient-to-r from-gray-900 to-gray-700 rounded-3xl p-8 md:p-12 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">Stay in the Loop</h2>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Subscribe to our newsletter for exclusive deals, new arrivals, and special offers.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto text-white">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-white text-gray-900 rounded-full font-medium hover:bg-gray-100 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Home;
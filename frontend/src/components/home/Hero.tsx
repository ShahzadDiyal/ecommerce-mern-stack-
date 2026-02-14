// components/home/Hero.tsx
import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon, SparklesIcon } from '@heroicons/react/24/outline';

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [counters, setCounters] = useState({
    customers: 0,
    products: 0,
    support: 0,
    shipping: 0
  });
  
  const counterRef = useRef<HTMLDivElement>(null);
  const animationStarted = useRef(false);

  const slides = [
    {
      id: 1,
      title: "Discover Your Perfect",
      highlight: "Shopping Experience",
      description: "Shop the latest trends in fashion, electronics, and home decor. Quality products at competitive prices, delivered to your doorstep.",
      image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1920&h=1080&fit=crop",
    },
    {
      id: 2,
      title: "Summer Collection",
      highlight: "Up to 50% Off",
      description: "Get ready for summer with our exclusive collection. Fresh styles, cool designs, and unbeatable prices.",
      image: "https://images.unsplash.com/photo-1544098020-dc50be1b298f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHN1bW1lciUyMGZhc2hpb258ZW58MHwwfDB8fHww",
    },
    {
      id: 3,
      title: "Tech Essentials",
      highlight: "Latest Gadgets",
      description: "Discover cutting-edge technology with our curated selection of electronics. Innovation meets style.",
      image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1920&h=1080&fit=crop",
    },
    {
      id: 4,
      title: "Home & Living",
      highlight: "Cozy Collection",
      description: "Transform your space with our beautiful home decor. From modern minimalism to classic elegance.",
      image: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=1920&h=1080&fit=crop",
    }
  ];

  // Auto-play slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Animated counters
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !animationStarted.current) {
          animationStarted.current = true;
          
          const targetValues = {
            customers: 50233,
            products: 12847,
            support: 247,
            shipping: 100
          };
          
          const duration = 2000; // 2 seconds
          const steps = 60;
          const interval = duration / steps;
          
          let step = 0;
          const timer = setInterval(() => {
            step++;
            const progress = step / steps;
            
            setCounters({
              customers: Math.floor(progress * targetValues.customers),
              products: Math.floor(progress * targetValues.products),
              support: Math.floor(progress * targetValues.support),
              shipping: Math.floor(progress * targetValues.shipping)
            });
            
            if (step >= steps) {
              clearInterval(timer);
              setCounters(targetValues);
            }
          }, interval);
        }
      },
      { threshold: 0.5 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-[700px] lg:h-[800px] overflow-hidden">
      {/* Background Images */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-90' : 'opacity-0'
          }`}
        >
          {/* Image with Blue-Black Gradient Overlay */}
          <div className="absolute inset-0">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            {/* Gradient from blue to black with better transparency */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/95 to-blue-900/40"></div>
          </div>
        </div>
      ))}

      {/* Content - Perfectly Centered */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`transition-all duration-1000 ${
                index === currentSlide 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10 absolute inset-0 pointer-events-none'
              }`}
            >
              {/* Floating Badge */}
              <div className="flex justify-center mb-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600/30 backdrop-blur-sm rounded-full border border-blue-500/30">
                  <SparklesIcon className="w-4 h-4 text-white" />
                  <span className="text-sm font-bold text-white">Welcome to Basit Shop</span>
                </div>
              </div>

              {/* Main Heading */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                {slide.title}
                <span className="block mt-2 bg-gradient-to-r from-blue-600 via-blue-300 to-blue-800 bg-clip-text text-transparent">
                  {slide.highlight}
                </span>
              </h1>
              
              {/* Description */}
              <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
                {slide.description}
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/products"
                  className="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-full font-semibold overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/30 hover:scale-105"
                >
                  <span className="relative z-10 flex items-center">
                    Shop Now
                    <ArrowRightIcon className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-900 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </Link>
                
                {/* <Link
                  to="/categories"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:border-white/50"
                >
                  Browse Categories
                </Link> */}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 p-3 bg-black/30 backdrop-blur-sm text-white rounded-full hover:bg-blue-600/50 transition-all duration-300 hover:scale-110 z-20 group"
        aria-label="Previous slide"
      >
        <ChevronLeftIcon className="w-6 h-6 group-hover:scale-110 transition-transform" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 p-3 bg-black/30 backdrop-blur-sm text-white rounded-full hover:bg-blue-600/50 transition-all duration-300 hover:scale-110 z-20 group"
        aria-label="Next slide"
      >
        <ChevronRightIcon className="w-6 h-6 group-hover:scale-110 transition-transform" />
      </button>

      {/* Slide Indicators */}
      {/* <div className="absolute bottom-48 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 ${
              index === currentSlide 
                ? 'w-12 h-3 bg-blue-500 shadow-lg shadow-blue-500/50' 
                : 'w-3 h-3 bg-white/40 hover:bg-white/60'
            } rounded-full`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div> */}

      {/* Stats Section with Animated Counters */}
      <div ref={counterRef} className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/95 to-transparent pt-16 pb-8 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center transform transition-all duration-500 hover:scale-110">
              <div className="text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-blue-300 bg-clip-text">
                {counters.customers.toLocaleString()}+
              </div>
              <div className="text-sm text-gray-400 mt-2 font-medium tracking-wide">HAPPY CUSTOMERS</div>
            </div>
            <div className="text-center transform transition-all duration-500 hover:scale-110">
              <div className="text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-blue-300 bg-clip-text">
                {counters.products.toLocaleString()}+
              </div>
              <div className="text-sm text-gray-400 mt-2 font-medium tracking-wide">PRODUCTS</div>
            </div>
            <div className="text-center transform transition-all duration-500 hover:scale-110">
              <div className="text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-blue-300 bg-clip-text">
               24/7
              </div>
              <div className="text-sm text-gray-400 mt-2 font-medium tracking-wide">SUPPORT</div>
            </div>
            <div className="text-center transform transition-all duration-500 hover:scale-110">
              <div className="text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-blue-300 bg-clip-text">
                {counters.shipping}%
              </div>
              <div className="text-sm text-gray-400 mt-2 font-medium tracking-wide">FREE SHIPPING</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
// pages/Products.tsx
import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import ProductCard from "../components/products/ProductCard";
import Container from "../components/layout/Container";
import { 
  MagnifyingGlassIcon, 
  FunnelIcon,
  XMarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  AdjustmentsHorizontalIcon,
  Squares2X2Icon,
  ListBulletIcon,
  SparklesIcon,
  FireIcon,
  StarIcon
} from '@heroicons/react/24/outline';

interface Product {
  _id: string;
  name: string;
  slug: string;
  price: number;
  description: string;
  category: { _id: string; name: string; slug: string };
  image: string;
  isFeatured?: boolean;
  createdAt?: string;
  rating?: number;
  numReviews?: number;
}

interface Category {
  _id: string;
  name: string;
  slug: string;
  productCount?: number;
}

const Products: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryMap, setCategoryMap] = useState<Map<string, string>>(new Map());
  const [hoveredFilter, setHoveredFilter] = useState<string | null>(null);

  const [searchTerm, setSearchTerm] = useState(searchParams.get("keyword") || "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "all");
  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "default");
  const [currentPage, setCurrentPage] = useState(Number(searchParams.get("page")) || 1);

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const { data } = await axios.get("/categories");
      const categoriesList = data.categories || data || [];
      setCategories(categoriesList);
      
      const map = new Map();
      categoriesList.forEach((cat: Category) => {
        map.set(cat.slug, cat._id);
        map.set(cat._id, cat._id);
      });
      setCategoryMap(map);
    } catch (err) {
      console.error("Categories fetch failed", err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      const params: any = {
        page: currentPage,
        limit: 12,
      };

      if (searchTerm.trim()) params.keyword = searchTerm.trim();
      
      if (selectedCategory !== "all") {
        const categoryId = categoryMap.get(selectedCategory) || selectedCategory;
        params.category = categoryId;
      }
      
      if (sortBy !== "default") params.sort = sortBy;

      const { data } = await axios.get("/products", { params });

      let productList = [];
      let total = 0;
      let pages = 1;

      if (data.products) {
        productList = data.products;
        total = data.total || 0;
        pages = data.pages || data.totalPages || 1;
      } else if (data.data) {
        productList = data.data;
        total = data.count || data.total || 0;
        pages = data.totalPages || 1;
      } else if (data.docs) {
        productList = data.docs;
        total = data.totalDocs || data.total || 0;
        pages = data.totalPages || 1;
      } else if (Array.isArray(data)) {
        productList = data;
        total = data.length;
        pages = 1;
      } else {
        productList = [];
      }

      setProducts(productList);
      setTotalProducts(total);
      setTotalPages(pages);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load products");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (categoryMap.size > 0 || selectedCategory === "all") {
      fetchProducts();
    }
  }, [currentPage, searchTerm, selectedCategory, sortBy, categoryMap]);

  useEffect(() => {
    const params: any = { page: currentPage, limit: 12 };
    if (searchTerm) params.keyword = searchTerm;
    if (selectedCategory !== "all") params.category = selectedCategory;
    if (sortBy !== "default") params.sort = sortBy;

    setSearchParams(params, { replace: true });
  }, [currentPage, searchTerm, selectedCategory, sortBy, setSearchParams]);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("all");
    setSortBy("default");
    setCurrentPage(1);
    setShowMobileFilters(false);
  };

  const getSortLabel = (value: string) => {
    const labels: Record<string, string> = {
      default: 'Default',
      price: 'Price: Low to High',
      '-price': 'Price: High to Low',
      name: 'Name A-Z',
      '-createdAt': 'Newest First'
    };
    return labels[value] || value;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Hero Section with 3D Effect */}
      <div className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 text-white overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cdefs%3E%3Cpattern id=\'grid\' width=\'60\' height=\'60\' patternUnits=\'userSpaceOnUse\'%3E%3Cpath d=\'M 60 0 L 0 0 0 60\' fill=\'none\' stroke=\'rgba(255,255,255,0.1)\' stroke-width=\'1\'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'url(%23grid)\'/%3E%3C/svg%3E')] opacity-20"></div>
        
        <Container className="relative py-20 md:py-28">
          <div className="max-w-4xl mx-auto text-center">
            {/* Animated Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8 animate-float">
              <SparklesIcon className="w-4 h-4 text-yellow-300" />
              <span className="text-sm font-medium text-white/90">Premium Collection 2026</span>
            </div>
            
            {/* Main Title */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="inline-block animate-glow">Discover</span>{' '}
              <span className="bg-gradient-to-r from-yellow-600 via-orange-600 to-pink-600 bg-clip-text text-transparent animate-gradient">
                Amazing
              </span>{' '}
              <br className="hidden sm:block" />
              <span className="inline-block mt-2">Products</span>
            </h1>
            
            {/* Description */}
            <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10 leading-relaxed">
              Explore thousands of products curated just for you. 
              From trending items to timeless classics.
            </p>
            
            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-8">
              <div className="text-center group cursor-default">
                <div className="text-3xl font-bold text-white group-hover:scale-110 transition-transform duration-300">
                  {totalProducts}+
                </div>
                <div className="text-sm text-blue-200">Products</div>
              </div>
              <div className="text-center group cursor-default">
                <div className="text-3xl font-bold text-white group-hover:scale-110 transition-transform duration-300">
                  {categories.length}+
                </div>
                <div className="text-sm text-blue-200">Categories</div>
              </div>
              <div className="text-center group cursor-default">
                <div className="text-3xl font-bold text-white group-hover:scale-110 transition-transform duration-300">
                  24/7
                </div>
                <div className="text-sm text-blue-200">Support</div>
              </div>
            </div>
          </div>
        </Container>

        {/* Curved Bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white" fillOpacity="0.1"/>
            <path d="M0 120L60 112.5C120 105 240 90 360 82.5C480 75 600 75 720 78.75C840 82.5 960 90 1080 93.75C1200 97.5 1320 97.5 1380 97.5L1440 97.5V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white" fillOpacity="0.2"/>
          </svg>
        </div>
      </div>

      <Container className="py-12 -mt-10 relative z-10">
        {/* Filter Bar - Desktop */}
        <div className="hidden lg:block mb-10">
          <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl shadow-blue-500/10 p-6 border border-white/50">
            <div className="grid grid-cols-4 gap-4">
              {/* Search */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur"></div>
                <div className="relative">
                  <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-100 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all outline-none"
                  />
                </div>
              </div>

              {/* Category Filter */}
              <div className="relative group">
                <select
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value);
                    setCurrentPage(1);
                  }}
                  onMouseEnter={() => setHoveredFilter('category')}
                  onMouseLeave={() => setHoveredFilter(null)}
                  className="w-full px-4 py-4 bg-white border-2 border-gray-100 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all outline-none appearance-none cursor-pointer"
                >
                  <option value="all">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name} {cat.productCount ? `(${cat.productCount})` : ''}
                    </option>
                  ))}
                </select>
                <FunnelIcon className={`absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-all duration-300 ${
                  hoveredFilter === 'category' ? 'text-blue-500 rotate-180' : 'text-gray-400'
                }`} />
              </div>

              {/* Sort By */}
              <div className="relative group">
                <select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setCurrentPage(1);
                  }}
                  onMouseEnter={() => setHoveredFilter('sort')}
                  onMouseLeave={() => setHoveredFilter(null)}
                  className="w-full px-4 py-4 bg-white border-2 border-gray-100 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all outline-none appearance-none cursor-pointer"
                >
                  <option value="default">Sort: Default</option>
                  <option value="price">Price: Low to High</option>
                  <option value="-price">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                  <option value="-createdAt">Newest First</option>
                </select>
                <AdjustmentsHorizontalIcon className={`absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-all duration-300 ${
                  hoveredFilter === 'sort' ? 'text-blue-500 rotate-180' : 'text-gray-400'
                }`} />
              </div>

              {/* View Toggle */}
              <div className="flex items-center gap-2 bg-gray-50 p-1 rounded-xl">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`flex-1 p-3 rounded-lg transition-all duration-300 ${
                    viewMode === 'grid' 
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 scale-105' 
                      : 'text-gray-600 hover:bg-white'
                  }`}
                >
                  <Squares2X2Icon className="w-5 h-5 mx-auto" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`flex-1 p-3 rounded-lg transition-all duration-300 ${
                    viewMode === 'list' 
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 scale-105' 
                      : 'text-gray-600 hover:bg-white'
                  }`}
                >
                  <ListBulletIcon className="w-5 h-5 mx-auto" />
                </button>
              </div>
            </div>

            {/* Active Filters */}
            {(searchTerm || selectedCategory !== 'all' || sortBy !== 'default') && (
              <div className="flex flex-wrap items-center gap-3 mt-4 pt-4 border-t border-gray-100">
                <span className="text-sm text-gray-500">Active filters:</span>
                {searchTerm && (
                  <span className="inline-flex items-center gap-1 px-4 py-2 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 rounded-full text-sm font-medium group hover:from-blue-100 hover:to-indigo-100 transition-all">
                    <MagnifyingGlassIcon className="w-4 h-4" />
                    {searchTerm}
                    <button onClick={() => setSearchTerm('')} className="hover:text-blue-900 ml-1">
                      <XMarkIcon className="w-4 h-4" />
                    </button>
                  </span>
                )}
                {selectedCategory !== 'all' && (
                  <span className="inline-flex items-center gap-1 px-4 py-2 bg-gradient-to-r from-purple-50 to-pink-50 text-purple-700 rounded-full text-sm font-medium group hover:from-purple-100 hover:to-pink-100 transition-all">
                    <FunnelIcon className="w-4 h-4" />
                    {categories.find(c => c._id === selectedCategory)?.name || selectedCategory}
                    <button onClick={() => setSelectedCategory('all')} className="hover:text-purple-900 ml-1">
                      <XMarkIcon className="w-4 h-4" />
                    </button>
                  </span>
                )}
                {sortBy !== 'default' && (
                  <span className="inline-flex items-center gap-1 px-4 py-2 bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 rounded-full text-sm font-medium group hover:from-green-100 hover:to-emerald-100 transition-all">
                    <AdjustmentsHorizontalIcon className="w-4 h-4" />
                    {getSortLabel(sortBy)}
                    <button onClick={() => setSortBy('default')} className="hover:text-green-900 ml-1">
                      <XMarkIcon className="w-4 h-4" />
                    </button>
                  </span>
                )}
                <button
                  onClick={clearFilters}
                  className="ml-auto text-sm text-gray-500 hover:text-red-500 transition-colors flex items-center gap-1"
                >
                  Clear all
                  <XMarkIcon className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Filter Button */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setShowMobileFilters(true)}
            className="w-full flex items-center justify-between p-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/40 transition-all group"
          >
            <span className="flex items-center gap-3">
              <AdjustmentsHorizontalIcon className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
              <span className="font-semibold">Filter & Sort</span>
            </span>
            <span className="bg-white/20 px-4 py-2 rounded-xl text-sm backdrop-blur-sm">
              {products.length} products
            </span>
          </button>
        </div>

        {/* Mobile Filters Modal */}
        {showMobileFilters && (
          <div className="fixed inset-0 z-50 lg:hidden animate-fadeIn">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowMobileFilters(false)}></div>
            <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 animate-slideUp">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Filter & Sort
                </h3>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-4 border-2 border-gray-100 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all"
                />

                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-4 border-2 border-gray-100 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all appearance-none bg-white"
                >
                  <option value="all">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>{cat.name}</option>
                  ))}
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-4 border-2 border-gray-100 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all appearance-none bg-white"
                >
                  <option value="default">Default</option>
                  <option value="price">Price: Low to High</option>
                  <option value="-price">Price: High to Low</option>
                  <option value="name">Name A-Z</option>
                  <option value="-createdAt">Newest First</option>
                </select>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={clearFilters}
                    className="flex-1 px-4 py-4 border-2 border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                  >
                    Clear
                  </button>
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="flex-1 px-4 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-blue-500/30 transition-all"
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Results Count */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-indigo-600 rounded-full"></div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Products</h2>
              <p className="text-sm text-gray-500">
                {loading ? 'Loading...' : `Showing ${products.length} of ${totalProducts}`}
              </p>
            </div>
          </div>
          {!loading && products.length > 0 && (
            <div className="flex items-center gap-2">
              <FireIcon className="w-5 h-5 text-orange-500 animate-pulse" />
              <span className="text-sm font-medium text-gray-700">Hot picks</span>
            </div>
          )}
        </div>

        {/* Error State */}
        {error && (
          <div className="mb-8 p-6 bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-red-500 rounded-2xl shadow-lg animate-shake">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <XMarkIcon className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h3 className="font-bold text-red-800">Oops! Something went wrong</h3>
                <p className="text-red-600">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center py-32">
            <div className="relative">
              <div className="w-20 h-20 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full animate-ping opacity-20"></div>
              </div>
            </div>
          </div>
        ) : products.length === 0 ? (
          // Empty State
          <div className="text-center py-20 bg-white/60 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50">
            <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center animate-float">
              <MagnifyingGlassIcon className="w-16 h-16 text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              We couldn't find any products matching your criteria. Try adjusting your filters.
            </p>
            <button
              onClick={clearFilters}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:shadow-xl hover:shadow-blue-500/30 transition-all hover:scale-105"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <>
            {/* Products Grid/List */}
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product, index) => (
                  <div
                    key={product._id}
                    className="animate-fadeInUp cursor-pointer"
                    style={{ animationDelay: `${index * 0.1}s` }}
                    onClick={() => navigate(`/product/${product._id}`)}
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {products.map((product, index) => (
                  <div
                    key={product._id}
                    className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 animate-fadeInUp cursor-pointer"
                    style={{ animationDelay: `${index * 0.1}s` }}
                    onClick={() => navigate(`/product/${product._id}`)}
                  >
                    <div className="flex flex-col sm:flex-row gap-6">
                      <div className="sm:w-48 h-48 rounded-xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 group">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
                            {product.name}
                          </h3>
                          <div className="flex items-center gap-1">
                            {[1,2,3,4,5].map((star) => (
                              <StarIcon key={star} className="w-4 h-4 text-yellow-400 fill-current" />
                            ))}
                            <span className="text-sm text-gray-500 ml-1">(24)</span>
                          </div>
                        </div>
                        <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                              ${product.price}
                            </span>
                            <span className="text-sm text-gray-400 line-through ml-2">${(product.price * 1.2).toFixed(2)}</span>
                          </div>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/product/${product._id}`);
                            }}
                            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:shadow-xl hover:shadow-blue-500/30 transition-all hover:scale-105"
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex flex-wrap items-center justify-center gap-3 mt-16">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-5 py-3 bg-white border-2 border-gray-200 rounded-xl hover:border-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 group"
                >
                  <ChevronLeftIcon className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                  Previous
                </button>
                
                <div className="flex items-center gap-2">
                  {[...Array(Math.min(5, totalPages))].map((_, i) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (currentPage <= 3) {
                      pageNum = i + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = currentPage - 2 + i;
                    }
                    
                    return (
                      <button
                        key={i}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`w-12 h-12 rounded-xl font-medium transition-all duration-300 ${
                          currentPage === pageNum
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 scale-110'
                            : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-blue-500 hover:scale-105'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => setCurrentPage(p => p + 1)}
                  disabled={currentPage === totalPages}
                  className="px-5 py-3 bg-white border-2 border-gray-200 rounded-xl hover:border-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 group"
                >
                  Next
                  <ChevronRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            )}
          </>
        )}
      </Container>

      {/* Tailwind Custom Animations */}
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
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        @keyframes glow {
          0%, 100% { text-shadow: 0 0 20px rgba(255,255,255,0.5); }
          50% { text-shadow: 0 0 40px rgba(255,255,255,0.8); }
        }
        .animate-glow {
          animation: glow 2s ease-in-out infinite;
        }
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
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
        }
        @keyframes slideUp {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default Products;
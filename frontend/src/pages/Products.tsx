import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import ProductCard from "../components/products/ProductCard";
import Container from "../components/layout/Container";
import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline';

// You can keep this interface (copy from your context)
interface Product {
  _id: string;
  name: string;
  slug: string;
  price: number;
  description: string;
  category: { _id: string; name: string; slug: string };
  image: string;
  // ... other fields you need
}

const Products: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  const [searchTerm, setSearchTerm] = useState(searchParams.get("keyword") || "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "all");
  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "default");
  const [currentPage, setCurrentPage] = useState(Number(searchParams.get("page")) || 1);

  // For category dropdown – you can fetch them separately or hardcode for now
  const [categories, setCategories] = useState<{ _id: string; name: string }[]>([]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      const params: any = {
        page: currentPage,
        limit: 12,
      };

      if (searchTerm.trim()) params.keyword = searchTerm.trim();
      if (selectedCategory !== "all") params.category = selectedCategory;
      if (sortBy !== "default") params.sort = sortBy;

      console.log("Request params:", params);

      const { data } = await axios.get("/products", { params }); // ← or full URL if needed

      console.log("API response:", data);

      // ────────────────────────────────────────────────
      //   VERY IMPORTANT: adapt this part to YOUR backend response shape
      // ────────────────────────────────────────────────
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

  // Optional: fetch categories separately (if you still want dropdown)
  const fetchCategories = async () => {
    try {
      const { data } = await axios.get("/categories");
      setCategories(data.categories || data || []);
    } catch (err) {
      console.error("Categories fetch failed", err);
    }
  };

  useEffect(() => {
    fetchCategories(); // only once
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [currentPage, searchTerm, selectedCategory, sortBy]);

  useEffect(() => {
    // Sync URL when state changes
    const params: any = { page: currentPage, limit: 12 };
    if (searchTerm) params.keyword = searchTerm;
    if (selectedCategory !== "all") params.category = selectedCategory;
    if (sortBy !== "default") params.sort = sortBy;

    setSearchParams(params, { replace: true });
  }, [currentPage, searchTerm, selectedCategory, sortBy, setSearchParams]);

  return (
    <>
      <div className="bg-gradient-to-r from-gray-900 to-gray-700 text-white py-16">
        <Container>
          <h1 className="text-4xl font-bold mb-4">Our Products</h1>
          <p className="text-xl text-gray-300">Discover our collection</p>
        </Container>
      </div>

      <Container className="py-8">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 p-4 bg-white rounded-xl shadow-sm">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2 border rounded-lg"
            />
          </div>

          <div className="flex items-center gap-2">
            <FunnelIcon className="w-5 h-5 text-gray-400" />
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setCurrentPage(1);
              }}
              className="px-4 py-2 border rounded-lg"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setCurrentPage(1);
            }}
            className="px-4 py-2 border rounded-lg"
          >
            <option value="default">Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name A–Z</option>
            <option value="-createdAt">Newest</option>
          </select>
        </div>

        {error && <div className="text-red-600 mb-4">{error}</div>}

        <p className="text-gray-600 mb-6">
          {loading ? "Loading..." : `Showing ${products.length} of ${totalProducts} products`}
        </p>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin h-12 w-12 border-4 border-black border-t-transparent rounded-full"></div>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No products found</p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("all");
                setSortBy("default");
                setCurrentPage(1);
              }}
              className="mt-4 text-black underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>

            {/* Simple pagination – improve later if needed */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-10 gap-3">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-5 py-2 border rounded disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="px-4 py-2 font-medium">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(p => p + 1)}
                  disabled={currentPage === totalPages}
                  className="px-5 py-2 border rounded disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </Container>
    </>
  );
};

export default Products;
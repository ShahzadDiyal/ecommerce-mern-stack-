import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export interface Product {
  _id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  description: string;
  category: {
    _id: string;
    name: string;
    slug: string;
  };
  image: string;
  images: string[];
  stock: number;
  sold: number;
  rating: number;
  numReviews: number;
  isFeatured: boolean;
  isNew: boolean;
  isActive: boolean;
  createdAt: string;
}

interface ProductContextType {
  products: Product[];
  featuredProducts: Product[];
  loading: boolean;
  error: string | null;
  fetchProducts: (params?: any) => Promise<void>;
  fetchProductById: (id: string) => Promise<Product | null>;
  fetchProductBySlug: (slug: string) => Promise<Product | null>;
  totalPages: number;
  currentPage: number;
  totalProducts: number;
}

export const ProductContext = createContext<ProductContextType | null>(null);

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  const fetchProducts = async (params?: any) => {
  try {
    setLoading(true);
    setError(null);

    const { data } = await axios.get("/products", { params });
    
    console.log("=== RAW API RESPONSE ===");
    console.log(data);
    console.log("========================");

    // Temporary fallback – adjust based on what you see in console
    let productList = [];
    let total = 0;
    let pages = 1;
    let page = 1;

    if (Array.isArray(data)) {
      productList = data;
      total = data.length;
    } else if (data.products) {
      productList = data.products;
      total = data.total || 0;
      pages = data.pages || 1;
      page = data.page || 1;
    } else if (data.data) {
      productList = data.data;
      total = data.count || data.total || 0;
      pages = data.totalPages || data.pages || 1;
      page = data.page || 1;
    } else if (data.docs) {   // mongoose-paginate-v2 style
      productList = data.docs;
      total = data.totalDocs || data.total || 0;
      pages = data.totalPages || 1;
      page = data.page || 1;
    }

    setProducts(productList);
    setTotalProducts(total);
    setTotalPages(pages);
    setCurrentPage(page);

  } catch (error: any) {
    const msg = error.response?.data?.message || error.message || "Failed to load products";
    setError(msg);
    console.error("Fetch products error:", error);
  } finally {
    setLoading(false);
  }
};

  const fetchProductById = async (id: string): Promise<Product | null> => {
    try {
      const { data } = await axios.get(`/products/${id}`);
      return data;
    } catch (error: any) {
      setError(error.response?.data?.message || "Failed to fetch product");
      console.error("Error fetching product:", error);
      return null;
    }
  };

  const fetchProductBySlug = async (slug: string): Promise<Product | null> => {
    try {
      const { data } = await axios.get(`/products/slug/${slug}`);
      return data;
    } catch (error: any) {
      setError(error.response?.data?.message || "Failed to fetch product");
      console.error("Error fetching product:", error);
      return null;
    }
  };

  const fetchFeaturedProducts = async () => {
    try {
      const { data } = await axios.get("/products/featured");
      setFeaturedProducts(data);
    } catch (error: any) {
      console.error("Error fetching featured products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchFeaturedProducts();
  }, []);

  return (
    <ProductContext.Provider
      value={{
        products,
        featuredProducts,
        loading,
        error,
        fetchProducts,
        fetchProductById,
        fetchProductBySlug,
        totalPages,
        currentPage,
        totalProducts,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};
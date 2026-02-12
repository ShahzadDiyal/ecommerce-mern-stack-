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
      const { data } = await axios.get("/products", { params });
      setProducts(data.products || data);
      setTotalPages(data.pages || 1);
      setCurrentPage(data.page || 1);
      setTotalProducts(data.total || data.length);
    } catch (error: any) {
      setError(error.response?.data?.message || "Failed to fetch products");
      console.error("Error fetching products:", error);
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
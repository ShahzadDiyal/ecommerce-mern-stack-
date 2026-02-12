import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
  isActive: boolean;
}

interface CategoryContextType {
  categories: Category[];
  loading: boolean;
  error: string | null;
  fetchCategories: () => Promise<void>;
  fetchCategoryById: (id: string) => Promise<Category | null>;
  fetchCategoryBySlug: (slug: string) => Promise<Category | null>;
}

export const CategoryContext = createContext<CategoryContextType | null>(null);

export const CategoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/categories");
      setCategories(data);
    } catch (error: any) {
      setError(error.response?.data?.message || "Failed to fetch categories");
      console.error("Error fetching categories:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategoryById = async (id: string): Promise<Category | null> => {
    try {
      const { data } = await axios.get(`/categories/${id}`);
      return data;
    } catch (error: any) {
      setError(error.response?.data?.message || "Failed to fetch category");
      console.error("Error fetching category:", error);
      return null;
    }
  };

  const fetchCategoryBySlug = async (slug: string): Promise<Category | null> => {
    try {
      const { data } = await axios.get(`/categories/slug/${slug}`);
      return data;
    } catch (error: any) {
      setError(error.response?.data?.message || "Failed to fetch category");
      console.error("Error fetching category:", error);
      return null;
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <CategoryContext.Provider
      value={{
        categories,
        loading,
        error,
        fetchCategories,
        fetchCategoryById,
        fetchCategoryBySlug,
      }}
    >
      {children}
    </CategoryContext.Provider>
  );
};
import React, { createContext } from "react";
import { products } from "../data/products";

interface ProductContextType {
  products: typeof products;
}

export const ProductContext =
  createContext<ProductContextType | null>(null);

export const ProductProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  return (
    <ProductContext.Provider value={{ products }}>
      {children}
    </ProductContext.Provider>
  );
};

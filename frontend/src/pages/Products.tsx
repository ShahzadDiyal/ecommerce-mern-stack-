import React, { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import ProductCard from "../components/products/ProductCard";
import Container from "../components/layout/Container";

const Products: React.FC = () => {
  const productCtx = useContext(ProductContext);

  if (!productCtx) return null;

  return (
    <Container>
      <h2 className="text-3xl font-bold my-8">All Products</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {productCtx.products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </Container>
  );
};

export default Products;

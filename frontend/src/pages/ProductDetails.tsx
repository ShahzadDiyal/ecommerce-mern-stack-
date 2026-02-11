import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";
import { CartContext } from "../context/CartContext";
import Container from "../components/layout/Container";

const ProductDetails: React.FC = () => {
  const { id } = useParams();
  const productCtx = useContext(ProductContext);
  const cartCtx = useContext(CartContext);

  if (!productCtx || !cartCtx) return null;

  const product = productCtx.products.find((p) => p._id === id);

  if (!product) return <p>Product not found</p>;

  return (
    <Container>
      <div className="grid md:grid-cols-2 gap-10 py-10">
        <img src={product.image} alt={product.name} />

        <div>
          <h2 className="text-3xl font-bold">{product.name}</h2>
          <p className="text-xl my-4">${product.price}</p>
          <p className="text-gray-600">{product.description}</p>

          <button
            onClick={() =>
              cartCtx.addToCart({
                ...product,
                qty: 1,
              })
            }
            className="mt-6 bg-black text-white px-6 py-3 rounded"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Container>
  );
};

export default ProductDetails;

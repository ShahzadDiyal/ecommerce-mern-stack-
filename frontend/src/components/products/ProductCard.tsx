import React from "react";
import { Link } from "react-router-dom";

interface Props {
  product: any;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  return (
    <div className="border rounded-lg p-4 hover:shadow-lg transition">
      <Link to={`/product/${product._id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover"
        />

        <h3 className="mt-4 font-semibold">{product.name}</h3>
        <p className="text-gray-500">${product.price}</p>
      </Link>
    </div>
  );
};

export default ProductCard;

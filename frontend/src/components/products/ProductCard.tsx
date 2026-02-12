// components/products/ProductCard.tsx
import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import { ShoppingCartIcon, HeartIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

interface Props {
  product: any;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  const cartCtx = useContext(CartContext);
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    cartCtx?.addToCart({ ...product, qty: 1 });
  };

  return (
    <div
      className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product._id}`} className="block">
        {/* Image Container */}
        <div className="relative overflow-hidden h-64 bg-gray-100">
          <img
            src={product.image || 'https://via.placeholder.com/400x400?text=Product'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          
          {/* Overlay */}
          <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <button
              onClick={handleAddToCart}
              className="bg-white text-gray-900 px-6 py-3 rounded-full font-medium text-sm hover:bg-gray-900 hover:text-white transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Quick Add
            </button>
          </div>

          {/* Like Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              setIsLiked(!isLiked);
            }}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-colors"
          >
            {isLiked ? (
              <HeartSolidIcon className="w-5 h-5 text-red-500" />
            ) : (
              <HeartIcon className="w-5 h-5 text-gray-600" />
            )}
          </button>

          {/* Badge */}
          {product.isNew && (
            <span className="absolute top-4 left-4 bg-black text-white px-3 py-1 rounded-full text-xs font-medium">
              New
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-black transition-colors">
            {product.name}
          </h3>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-gray-900">
                ${product.price}
              </p>
              {product.originalPrice && (
                <p className="text-sm text-gray-400 line-through">
                  ${product.originalPrice}
                </p>
              )}
            </div>
            
            <button
              onClick={handleAddToCart}
              className="p-2.5 rounded-full bg-gray-100 hover:bg-black group/btn transition-colors"
            >
              <ShoppingCartIcon className="w-5 h-5 text-gray-600 group-hover/btn:text-white transition-colors" />
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
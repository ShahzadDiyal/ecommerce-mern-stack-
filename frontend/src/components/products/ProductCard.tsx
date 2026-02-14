// components/products/ProductCard.tsx
import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import { 
  ShoppingCartIcon, 
  HeartIcon, 
  StarIcon,
  EyeIcon,
  TruckIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

interface Props {
  product: any;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  const cartCtx = useContext(CartContext);
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    cartCtx?.addToCart({ ...product, qty: 1 });
  };

  // Calculate discount percentage
  const discount = product.originalPrice && product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  // Generate random rating for demo (replace with actual rating from product)
  const rating = product.rating || 4.5;
  const reviewCount = product.numReviews || Math.floor(Math.random() * 50) + 10;

  return (
    <div
      className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product._id}`} className="block">
        {/* Image Container */}
        <div className="relative overflow-hidden h-64 bg-gradient-to-br from-gray-100 to-gray-200">
          <img
            src={!imageError ? product.image : 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            onError={() => setImageError(true)}
          />
          
          {/* Gradient Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}></div>

          

          {/* Like Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsLiked(!isLiked);
            }}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white transition-all duration-300 hover:scale-110 shadow-lg z-10"
          >
            {isLiked ? (
              <HeartSolidIcon className="w-5 h-5 text-red-500" />
            ) : (
              <HeartIcon className="w-5 h-5 text-gray-600" />
            )}
          </button>

          

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {discount > 0 && (
              <span className="bg-red-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
                -{discount}%
              </span>
            )}
            {product.isNew && (
              <span className="bg-black text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
                New
              </span>
            )}
          </div>

          {/* Stock Status */}
          {product.stock !== undefined && (
            <div className="absolute bottom-4 left-4">
              {product.stock > 0 ? (
                <span className="bg-green-500/90 text-white px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-sm">
                  In Stock ({product.stock})
                </span>
              ) : (
                <span className="bg-red-500/90 text-white px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-sm">
                  Out of Stock
                </span>
              )}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Category */}
          {product.category && (
            <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider">
              {typeof product.category === 'string' ? product.category : product.category.name}
            </p>
          )}

          {/* Product Name */}
          <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors text-lg">
            {product.name}
          </h3>
          
          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <StarIcon
                  key={star}
                  className={`w-4 h-4 ${
                    star <= Math.floor(rating)
                      ? 'text-yellow-400 fill-current'
                      : star <= rating
                      ? 'text-yellow-400 fill-current opacity-50'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-500">({reviewCount})</span>
          </div>

          {/* Price Section */}
          <div className="flex items-baseline justify-between mb-4">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-gray-900">
                ${product.price?.toFixed(2)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-sm text-gray-400 line-through">
                    ${product.originalPrice?.toFixed(2)}
                  </span>
                </>
              )}
            </div>
            
            {/* Add to Cart Button (Desktop) */}
            <button
              onClick={handleAddToCart}
              className="p-2.5 rounded-full bg-gray-100 hover:bg-black group/btn transition-all duration-300 hover:scale-110 hover:shadow-lg"
              title="Add to Cart"
            >
              <ShoppingCartIcon className="w-5 h-5 text-gray-600 group-hover/btn:text-white transition-colors" />
            </button>
          </div>

          {/* Additional Info */}
          <div className="grid grid-cols-2 gap-2 pt-3 border-t border-gray-100">
            {/* Free Shipping Badge */}
            {product.price && product.price > 50 && (
              <div className="flex items-center gap-1.5 text-xs text-gray-600">
                <TruckIcon className="w-3.5 h-3.5 text-green-600" />
                <span>Free Shipping</span>
              </div>
            )}

            {/* Warranty/Guarantee */}
            {product.warranty && (
              <div className="flex items-center gap-1.5 text-xs text-gray-600">
                <ShieldCheckIcon className="w-3.5 h-3.5 text-blue-600" />
                <span>{product.warranty}</span>
              </div>
            )}
          </div>

          {/* Delivery Estimate */}
          <div className="mt-3 text-xs text-gray-500">
            {product.stock > 0 && (
              <p>🚚 Delivery by {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
            )}
          </div>
        </div>

        {/* Hover Border Effect */}
        <div className={`absolute inset-0 border-2 border-blue-500 rounded-2xl transition-opacity duration-300 pointer-events-none ${isHovered ? 'opacity-100' : 'opacity-0'}`}></div>
      </Link>
    </div>
  );
};

export default ProductCard;
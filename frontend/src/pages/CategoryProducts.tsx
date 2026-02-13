// pages/CategoryProducts.tsx
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Container from "../components/layout/Container";

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description?: string;
}

const CategoryProducts: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Handle case when categoryId is undefined
    if (!categoryId) {
      setError("Category not found");
      setLoading(false);
      return;
    }

    // Fetch products by category
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        // const response = await api.get(`/products/category/${categoryId}`);
        // setProducts(response.data);
        
        // Mock data for demonstration - with proper typing
        const mockProducts: Product[] = [
          { 
            id: '1', 
            name: 'Sample Product 1', 
            price: 99.99, 
            category: categoryId, 
            image: 'https://via.placeholder.com/300',
            description: 'Sample description'
          },
          { 
            id: '2', 
            name: 'Sample Product 2', 
            price: 149.99, 
            category: categoryId, 
            image: 'https://via.placeholder.com/300',
            description: 'Sample description'
          }
        ];
        setProducts(mockProducts);
      } catch (error) {
        console.error('Error fetching products:', error);
        setError('Failed to load products. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categoryId]);

  // Format category name for display
  const formatCategoryName = (category: string | undefined): string => {
    if (!category) return 'Category';
    return category.charAt(0).toUpperCase() + category.slice(1).replace(/-/g, ' ');
  };

  const categoryName = formatCategoryName(categoryId);

  if (loading) {
    return (
      <Container>
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
        </div>
      </Container>
    );
  }

  if (error || !categoryId) {
    return (
      <Container>
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Oops!</h2>
          <p className="text-gray-600 mb-8">{error || "Category not found"}</p>
          <Link 
            to="/products" 
            className="inline-block bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
          >
            Browse All Products
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="py-8">
        {/* Breadcrumb */}
        <nav className="flex mb-4 text-sm">
          <Link to="/" className="text-gray-500 hover:text-gray-700">Home</Link>
          <span className="mx-2 text-gray-500">/</span>
          <Link to="/products" className="text-gray-500 hover:text-gray-700">Products</Link>
          <span className="mx-2 text-gray-500">/</span>
          <span className="text-gray-900 font-medium">{categoryName}</span>
        </nav>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{categoryName}</h1>
          <p className="text-gray-600">
            Browse our collection of {categoryName.toLowerCase()}
          </p>
          <p className="text-sm text-gray-500 mt-2">
            {products.length} {products.length === 1 ? 'product' : 'products'} found
          </p>
        </div>
        
        {/* Products Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <Link 
                key={product.id} 
                to={`/product/${product.id}`}
                className="group border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="aspect-square bg-gray-100 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://via.placeholder.com/300?text=Product+Image';
                    }}
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-gray-900 group-hover:text-black transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 mt-1">${product.price.toFixed(2)}</p>
                  {product.description && (
                    <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                      {product.description}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-500 mb-4">No products found in this category.</p>
            <Link 
              to="/products" 
              className="inline-block bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
            >
              Browse All Products
            </Link>
          </div>
        )}
      </div>
    </Container>
  );
};

export default CategoryProducts;
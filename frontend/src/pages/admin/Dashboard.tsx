// pages/admin/Dashboard.tsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { 
  ShoppingBagIcon, 
  UsersIcon, 
  CurrencyDollarIcon,
  ShoppingCartIcon
} from '@heroicons/react/24/outline';
import axios from "axios";

// Types
interface Order {
  _id: string;
  totalPrice: number;
  orderItems: any[];
  status: string;
  createdAt: string;
}

interface Product {
  _id: string;
  name: string;
  price: number;
  sold: number;
}

interface Stats {
  revenue: number;
  orders: number;
  customers: number;
  products: number;
}

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [popularProducts, setPopularProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Fetch stats
      const statsRes = await axios.get("http://localhost:5000/api/orders/stats")
      setStats(statsRes.data);

      // Fetch recent orders (last 5)
      const ordersRes = await axios.get("/api/orders?limit=8&sort=-createdAt")
      setRecentOrders(ordersRes.data.orders);

      // Fetch popular products (top 5 by sold count)
      const productsRes = await axios.get("/api/products?sort=-sold&limit=5")
      setPopularProducts(productsRes.data.products);

    } catch (err) {
      console.error("Failed to fetch dashboard data:", err);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return `$${amount.toLocaleString()}`;
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
      </div>
    );
  }

  const statsArray = [
    { name: 'Total Revenue', value: stats ? formatCurrency(stats.revenue) : '-', change: '+20.1%', icon: CurrencyDollarIcon },
    { name: 'Orders', value: stats ? stats.orders : '-', change: '+12.5%', icon: ShoppingCartIcon },
    { name: 'Customers', value: stats ? stats.customers : '-', change: '+18.2%', icon: UsersIcon },
    { name: 'Products', value: stats ? stats.products : '-', change: '+4.3%', icon: ShoppingBagIcon },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back, Admin</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statsArray.map((stat) => (
            <div key={stat.name} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <stat.icon className="w-6 h-6 text-gray-700" />
                </div>
                <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                  {stat.change}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-1">{stat.name}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Orders */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Recent Orders</h2>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order._id} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div>
                    <p className="font-medium">Order #{order._id.slice(-6).toUpperCase()}</p>
                    <p className="text-sm text-gray-600">{order.orderItems.length} items • {formatCurrency(order.totalPrice)}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    order.status === "processing" ? "bg-yellow-100 text-yellow-800" :
                    order.status === "pending" ? "bg-gray-100 text-gray-800" :
                    order.status === "shipped" ? "bg-blue-100 text-blue-800" :
                    order.status === "delivered" ? "bg-green-100 text-green-800" :
                    "bg-red-100 text-red-800"
                  }`}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                </div>
              ))}
            </div>
            <Link to="/admin/orders" className="inline-block mt-4 text-sm text-black hover:underline">
              View all orders →
            </Link>
          </div>

          {/* Popular Products */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Popular Products</h2>
            <div className="space-y-4">
              {popularProducts.map((product) => (
                <div key={product._id} className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg">
                    {/* Could add product image here */}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-gray-600">{formatCurrency(product.price)} • {product.sold} sold</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
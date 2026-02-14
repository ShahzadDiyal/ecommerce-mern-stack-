// AppRoutes.tsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Products from "../pages/Products";
import ProductDetails from "../pages/ProductDetails";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AdminRoute from "./AdminRoute";
import Dashboard from "../pages/admin/Dashboard";
import AdminProducts from "../pages/admin/Products";
import Orders from "../pages/admin/Orders";
import Categories from "../pages/admin/Category";
import CategoryProducts from "../pages/CategoryProducts";
import Profile from "../pages/Profile";
import OrdersDetails from "../pages/OrdersDetails";
import MyOrders from "../pages/MyOrders";

import About from "../pages/info/About";
import Contact from "../pages/info/Contact";
import FAQ from "../pages/info/FAQ";
import Shipping from "../pages/info/Shipping";
import Returns from "../pages/info/Returns";
import Privacy from "../pages/info/Privacy";
import Terms from "../pages/info/Terms";
import TrackOrder from "../pages/info/TrackOrder";
import SizeGuide from "../pages/info/SizeGuide";


const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/my_orders" element={<MyOrders />} />
      <Route path="/my_orders/:id" element={<OrdersDetails />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/categories/:categoryId" element={<CategoryProducts />} />
      <Route path="/cart" element={<Cart />} />
      

      <Route path="/about" element={<About />} />
<Route path="/contact" element={<Contact />} />
<Route path="/faq" element={<FAQ />} />
<Route path="/shipping" element={<Shipping />} />
<Route path="/returns" element={<Returns />} />
<Route path="/privacy" element={<Privacy />} />
<Route path="/terms" element={<Terms />} />
<Route path="/track-order" element={<TrackOrder />} />
<Route path="/size-guide" element={<SizeGuide />} />


      {/* Protected Routes */}
      <Route path="/checkout" element={<Checkout />} />
       
      <Route
        path="/profile"
        element={
          // <PrivateRoute>
            <Profile />
          // </PrivateRoute>
        }
      />
      
      {/* Auth Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <Dashboard />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/products"
        element={
          <AdminRoute>
            <AdminProducts />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/orders"
        element={
          <AdminRoute>
            <Orders />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/categories"
        element={
          <AdminRoute>
            <Categories />
          </AdminRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
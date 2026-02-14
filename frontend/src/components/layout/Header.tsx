// components/layout/Header.tsx
import React, { useContext, useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { CartContext } from "../../context/CartContext";
import Container from "./Container";
import {
  ShoppingCartIcon,
  UserIcon,
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";

interface Category {
  id: number | string;
  name: string;
  slug: string;       // used in URL
  // you can add: description, image, etc. if your API returns them
}

const Header: React.FC = () => {
  const auth = useContext(AuthContext);
  const cartCtx = useContext(CartContext);
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(false);

  const location = useLocation();

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Fetch categories only for regular users
  useEffect(() => {
    const isAdmin = auth?.user?.role === "admin";
    if (isAdmin || categories.length > 0) return;

    const fetchCategories = async () => {
      try {
        setLoadingCategories(true);
        const res = await fetch("/api/categories"); // ← adjust your real endpoint
        if (!res.ok) throw new Error("Failed to fetch categories");
        const data = await res.json();

        // Assuming data is array of categories
        setCategories(data);
      } catch (err) {
        console.error("Categories fetch error:", err);
        // Optional: set fallback or show toast
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, [auth?.user?.role, categories.length]);

  const cartItemsCount =
    cartCtx?.cartItems.reduce((acc, item) => acc + item.qty, 0) || 0;

  const isAdmin = auth?.user?.role === "admin";

  const userNavLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
  ];

  const adminNavLinks = [
    { name: "Dashboard", path: "/admin" },
    { name: "Products", path: "/admin/products" },
    { name: "Orders", path: "/admin/orders" },
    { name: "Categories", path: "/admin/categories" },
  ];

  const navLinks = isAdmin ? adminNavLinks : userNavLinks;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-white shadow-sm"
      }`}
    >
      <Container>
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <Link
            to={isAdmin ? "/admin" : "/"}
            className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent hover:scale-105 transition-transform"
          >
            {isAdmin ? "Admin Panel" : "Basit Shop"}
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-gray-900 ${
                  location.pathname === link.path
                    ? "text-gray-900 border-b-2 border-gray-900"
                    : "text-gray-600"
                }`}
              >
                {link.name}
              </Link>
            ))}

          
            {/* Cart - Only for non-admin */}
            {!isAdmin && (
              <Link to="/cart" className="relative group">
                <div className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <ShoppingCartIcon className="w-5 h-5 text-gray-700" />
                  {cartItemsCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-black text-white text-xs w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                      {cartItemsCount}
                    </span>
                  )}
                </div>
              </Link>
            )}

            {/* User Menu */}
            {auth?.user ? (
              <div className="relative group">
                <button className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <UserIcon className="w-5 h-5 text-gray-700" />
                  <span className="text-sm font-medium text-gray-700">
                    {auth.user.name?.split(" ")[0]}
                  </span>
                </button>

                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  {isAdmin ? (
                    <>
                      <Link to="/admin" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        Dashboard
                      </Link>
                      <Link to="/admin/products" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        Manage Products
                      </Link>
                      <Link to="/admin/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        Manage Orders
                      </Link>
                      <Link to="/admin/categories" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        Manage Categories
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        My Profile
                      </Link>
                      <Link to="/my_orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        My Orders
                      </Link>
                    </>
                  )}
                  <button
                    onClick={auth.logout}
                    className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/login"
                className="bg-black text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                Sign In
              </Link>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden fixed inset-x-0 top-16 bg-white border-t border-gray-100 transition-all duration-300 ease-in-out ${
            isOpen ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
        >
          <div className="p-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2 rounded-lg text-sm font-medium ${
                  location.pathname === link.path
                    ? "bg-gray-900 text-white"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                {link.name}
              </Link>
            ))}

            {/* Mobile Dynamic Categories */}
            {!isAdmin && (
              <div className="space-y-2">
                <div className="px-4 py-2 text-sm font-medium text-gray-500">
                  Categories
                </div>
                {loadingCategories ? (
                  <div className="px-8 py-2 text-sm text-gray-500">Loading...</div>
                ) : categories.length === 0 ? (
                  <div className="px-8 py-2 text-sm text-gray-500">
                    No categories available
                  </div>
                ) : (
                  categories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/categories/${cat.slug || cat.id}`}
                      onClick={() => setIsOpen(false)}
                      className="block px-8 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50"
                    >
                      {cat.name}
                    </Link>
                  ))
                )}
              </div>
            )}

            {/* Mobile Cart */}
            {!isAdmin && (
              <Link
                to="/cart"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50"
              >
                <span>Cart</span>
                {cartItemsCount > 0 && (
                  <span className="bg-black text-white text-xs px-2 py-1 rounded-full">
                    {cartItemsCount}
                  </span>
                )}
              </Link>
            )}

            {auth?.user && (
              <>
                {!isAdmin && (
                  <>
                    <Link
                      to="/profile"
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50"
                    >
                      My Profile
                    </Link>
                    <Link
                      to="/orders"
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50"
                    >
                      My Orders
                    </Link>
                  </>
                )}
                <button
                  onClick={() => {
                    auth.logout();
                    setIsOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-50 rounded-lg"
                >
                  Logout
                </button>
              </>
            )}

            {!auth?.user && (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 bg-black text-white rounded-lg text-center text-sm font-medium"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </Container>
    </header>
  );
};

export default Header;
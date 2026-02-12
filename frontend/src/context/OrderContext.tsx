import React, { createContext, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "./AuthContext";

export interface OrderItem {
  product: string;
  name: string;
  price: number;
  image: string;
  qty: number;
}

export interface ShippingAddress {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface Order {
  _id: string;
  user: {
    _id: string;
    name: string;
    email: string;
  };
  orderItems: OrderItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  subtotal: number;
  taxPrice: number;
  shippingPrice: number;
  totalPrice: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  isPaid: boolean;
  paidAt?: string;
  isDelivered: boolean;
  deliveredAt?: string;
  trackingNumber?: string;
  createdAt: string;
}

interface OrderContextType {
  orders: Order[];
  currentOrder: Order | null;
  loading: boolean;
  error: string | null;
  createOrder: (orderData: any) => Promise<Order | null>;
  fetchMyOrders: () => Promise<void>;
  fetchOrderById: (id: string) => Promise<Order | null>;
  fetchOrders: (params?: any) => Promise<void>;
  updateOrderStatus: (id: string, status: string, trackingNumber?: string) => Promise<void>;
  totalPages: number;
  currentPage: number;
}

export const OrderContext = createContext<OrderContextType | null>(null);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const auth = useContext(AuthContext);

  const createOrder = async (orderData: any): Promise<Order | null> => {
    try {
      setLoading(true);
      const { data } = await axios.post("/orders", orderData);
      return data;
    } catch (error: any) {
      setError(error.response?.data?.message || "Failed to create order");
      console.error("Error creating order:", error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const fetchMyOrders = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/orders/myorders");
      setOrders(data);
    } catch (error: any) {
      setError(error.response?.data?.message || "Failed to fetch orders");
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrderById = async (id: string): Promise<Order | null> => {
    try {
      setLoading(true);
      const { data } = await axios.get(`/orders/${id}`);
      setCurrentOrder(data);
      return data;
    } catch (error: any) {
      setError(error.response?.data?.message || "Failed to fetch order");
      console.error("Error fetching order:", error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async (params?: any) => {
    try {
      setLoading(true);
      const { data } = await axios.get("/orders", { params });
      setOrders(data.orders);
      setTotalPages(data.pages || 1);
      setCurrentPage(data.page || 1);
    } catch (error: any) {
      setError(error.response?.data?.message || "Failed to fetch orders");
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (id: string, status: string, trackingNumber?: string) => {
    try {
      setLoading(true);
      const { data } = await axios.put(`/orders/${id}/status`, { status, trackingNumber });
      setCurrentOrder(data);
      // Update in orders list
      setOrders(orders.map(o => o._id === id ? data : o));
    } catch (error: any) {
      setError(error.response?.data?.message || "Failed to update order");
      console.error("Error updating order:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        currentOrder,
        loading,
        error,
        createOrder,
        fetchMyOrders,
        fetchOrderById,
        fetchOrders,
        updateOrderStatus,
        totalPages,
        currentPage,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};
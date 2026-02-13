// pages/Checkout.tsx
import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const Checkout = () => {
  const navigate = useNavigate();
  const cartCtx = useContext(CartContext);
  const cartItems = cartCtx?.cartItems || [];

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setStateValue] = useState("");
  const [zipCode, setZipCode] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Redirect if cart empty
  useEffect(() => {
    if (cartItems.length === 0) {
      navigate("/cart");
    }
  }, [cartItems, navigate]);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const taxPrice = 0;
  const shippingPrice = 0;
  const totalPrice = subtotal + taxPrice + shippingPrice;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !fullName.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !city.trim() ||
      !state.trim() ||
      !zipCode.trim()
    ) {
      setErrorMessage("Please fill in all required fields");
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    try {
      const orderData = {
        orderItems: cartItems.map((item) => ({
          product: item._id,
          name: item.name,
          price: item.price,
          image: item.image,
          qty: item.qty,
        })),
        shippingAddress: {
          address: address.trim(),
          city: city.trim(),
          state: state.trim(),
          zipCode: zipCode.trim(),
        },
        paymentMethod: "COD", // MUST match backend enum
        subtotal,
        taxPrice,
        shippingPrice,
        totalPrice,
      };

      const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create order");
      }

      // Clear cart
      cartCtx?.clearCart();

      navigate(`/order/${data._id}`);

    } catch (error: any) {
      console.error("Order creation failed:", error);
      setErrorMessage(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0 && !loading) return null;

  return (
    <div style={{ maxWidth: "650px", margin: "40px auto", padding: "0 20px" }}>
      <h1>Checkout</h1>

      {errorMessage && (
        <div style={{ color: "red", marginBottom: "20px" }}>
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <fieldset disabled={loading}>
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
          />

          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
          />

          <input
            type="text"
            placeholder="Street Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
          />

          <input
            type="text"
            placeholder="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
          />

          <input
            type="text"
            placeholder="State"
            value={state}
            onChange={(e) => setStateValue(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
          />

          <input
            type="text"
            placeholder="Zip Code"
            value={zipCode}
            onChange={(e) => setZipCode(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "25px" }}
          />

          <h3>Order Summary</h3>

          {cartItems.map((item) => (
            <div
              key={item._id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "10px",
              }}
            >
              <span>
                {item.name} × {item.qty}
              </span>
              <span>${(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}

          <h3>Total: ${totalPrice.toFixed(2)}</h3>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              background: "black",
              color: "white",
              border: "none",
              marginTop: "20px",
              cursor: "pointer",
            }}
          >
            {loading ? "Processing..." : "Place Order (Cash on Delivery)"}
          </button>
        </fieldset>
      </form>
    </div>
  );
};

export default Checkout;

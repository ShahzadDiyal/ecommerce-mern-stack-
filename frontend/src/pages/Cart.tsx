import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import Container from "../components/layout/Container";
import { Link } from "react-router-dom";

const Cart: React.FC = () => {
  const cartCtx = useContext(CartContext);

  if (!cartCtx) return null;

  const total = cartCtx.cartItems.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <Container>
      <h2 className="text-3xl font-bold my-8">Your Cart</h2>

      {cartCtx.cartItems.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cartCtx.cartItems.map((item) => (
            <div
              key={item._id}
              className="flex justify-between items-center border p-4 mb-4"
            >
              <div>
                <h3>{item.name}</h3>
                <p>${item.price}</p>
              </div>

              <button
                onClick={() =>
                  cartCtx.removeFromCart(item._id)
                }
                className="bg-red-500 text-white px-4 py-2"
              >
                Remove
              </button>
            </div>
          ))}

          <h3 className="text-xl font-bold">
            Total: ${total}
          </h3>

          <Link
            to="/checkout"
            className="mt-4 inline-block bg-black text-white px-6 py-3 rounded"
          >
            Proceed to Checkout
          </Link>
        </>
      )}
    </Container>
  );
};

export default Cart;

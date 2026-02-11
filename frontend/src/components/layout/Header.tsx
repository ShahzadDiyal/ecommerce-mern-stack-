import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import Container from "./Container";

const Header: React.FC = () => {
  const auth = useContext(AuthContext);
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <Container>
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl font-bold">
            MERN-Shop
          </Link>

          <nav className="hidden md:flex gap-6 items-center">
            <Link to="/products">Products</Link>
            <Link to="/cart">Cart</Link>

            {auth?.user ? (
              <>
                {auth.user.role === "admin" && (
                  <Link to="/admin">Admin</Link>
                )}
                <button
                  onClick={auth.logout}
                  className="bg-black text-white px-4 py-2 rounded"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="bg-black text-white px-4 py-2 rounded"
              >
                Login
              </Link>
            )}
          </nav>

          <button
            className="md:hidden"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>
      </Container>
    </header>
  );
};

export default Header;

import React from "react";
import Container from "../layout/Container";
import { Link } from "react-router-dom";

const Hero: React.FC = () => {
  return (
    <div className="bg-gray-100 py-20">
      <Container>
        <div className="text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold">
            Discover Premium Products
          </h1>

          <p className="text-gray-600 text-lg">
            Modern, Stylish and Affordable
          </p>

          <Link
            to="/products"
            className="bg-black text-white px-6 py-3 rounded"
          >
            Shop Now
          </Link>
        </div>
      </Container>
    </div>
  );
};

export default Hero;

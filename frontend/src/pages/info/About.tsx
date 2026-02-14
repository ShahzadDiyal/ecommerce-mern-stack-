// pages/info/About.tsx
import React from "react";
import Container from "../../components/layout/Container";
import { Link } from "react-router-dom";

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-800 text-white py-20">
        <Container>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Your trusted partner in online shopping since 2020
          </p>
        </Container>
      </div>

      <Container className="py-16">
        <div className="max-w-3xl mx-auto prose prose-lg">
          <h2>Our Story</h2>
          <p>
            Founded in 2020, Marketplace started with a simple mission: to provide 
            quality products at competitive prices with exceptional customer service. 
            What began as a small online store has grown into a trusted marketplace 
            serving thousands of happy customers worldwide.
          </p>

          <h2>Our Mission</h2>
          <p>
            We believe that shopping should be enjoyable, convenient, and trustworthy. 
            That's why we carefully curate our product selection, partner with reliable 
            suppliers, and ensure every order meets our high quality standards.
          </p>

          <h2>Our Values</h2>
          <ul>
            <li><strong>Quality:</strong> We never compromise on product quality</li>
            <li><strong>Integrity:</strong> Honest pricing and transparent policies</li>
            <li><strong>Customer First:</strong> Your satisfaction is our priority</li>
            <li><strong>Innovation:</strong> Constantly improving your shopping experience</li>
          </ul>
        </div>
      </Container>
    </div>
  );
};

export default About;
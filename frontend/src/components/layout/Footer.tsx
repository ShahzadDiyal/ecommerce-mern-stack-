import React from "react";
import Container from "./Container";

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-10 mt-16">
      <Container>
        <div className="text-center">
          <p>© 2026 MERN-Shop. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;

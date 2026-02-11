import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

interface Props {
  children: React.ReactElement;
}

const AdminRoute: React.FC<Props> = ({ children }) => {
  const auth = useContext(AuthContext);

  if (!auth?.user || auth.user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AdminRoute;

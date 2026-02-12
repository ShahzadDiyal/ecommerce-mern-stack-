// Check if user is admin (alias to avoid conflict with authMiddleware)
// export const adminOnly = (req, res, next) => {
//   if (req.user && req.user.role === "admin") {
//     return next(); // Add return here
//   } else {
//     return res.status(403).json({ message: "Admin access required" });
//   }
// };

// Check if user has specific role
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "Not authorized" });
    }
    
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: `User role ${req.user.role} is not authorized to access this route` 
      });
    }
    return next(); // Add return here
  };
};
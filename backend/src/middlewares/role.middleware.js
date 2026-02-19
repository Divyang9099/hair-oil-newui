const allowRoles = (...roles) => {
  return (req, res, next) => {
    console.log(`[Role Auth] Required: ${roles.join(', ')} | User: ${req.admin?.email} | Role: ${req.admin?.role}`);

    if (!req.admin || !roles.includes(req.admin.role)) {
      console.warn(`[Role Auth] DENIED: ${req.admin?.email} (${req.admin?.role}) tried accessing ${req.originalUrl}`);
      return res.status(403).json({
        message: "Access denied: insufficient permissions"
      });
    }
    return next();
  };
};

export default allowRoles;

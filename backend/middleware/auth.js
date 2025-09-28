module.exports = (role) => (req, res, next) => {
  const userRole = req.headers["x-role"]; // frontend will send "admin" or "user"

  if (role && userRole !== role) {
    return res.status(403).json({ message: "Access denied: Admins only" });
  }
  next();
};

const jwt = require("jsonwebtoken");

const requireAdmin = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({
      message: "Not authenticated",
    });
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  if (decoded.role !== "admin") {
    return res.status(403).json({
      message: "Admin is require",
    });
  }

  res.user = decoded;
  next();
};

module.exports = {
  requireAdmin,
};

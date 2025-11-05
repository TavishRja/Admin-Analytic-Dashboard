module.exports = function (req, res, next) {
  const role = req.headers.role;

  if (role !== "admin") {
    return res.status(401).json({ message: "Not authorized" });
  }

  next();
};

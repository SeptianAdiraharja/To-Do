const jwt = require("jsonwebtoken");

// Middleware untuk cek token
module.exports = function(req, res, next) {
  const token = req.header("Authorization")?.split(" ")[1]; // ambil token dari header
  if (!token) return res.status(401).json({ msg: "No token, authorization denied" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // verifikasi token
    req.user = decoded.user; // simpan user id ke request
    next();
  } catch (err) {
    res.status(401).json({ msg: "Token invalid" });
  }
};

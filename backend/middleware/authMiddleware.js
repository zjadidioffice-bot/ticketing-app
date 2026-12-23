const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    // دریافت توکن از Header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Access token is required",
      });
    }

    const token = authHeader.split(" ")[1];

    // اعتبارسنجی توکن
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // قرار دادن اطلاعات کاربر در درخواست
    req.user = {
      userId: decoded.sub,
      userType: decoded.userType,
    };

    // اجازه ادامه اجرای درخواست
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

module.exports = authMiddleware;

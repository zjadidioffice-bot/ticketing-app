const express = require("express");
const router = express.Router();

const { login } = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");
//login
router.post("/login", login);
//مشاهده احراز هویت
router.get("/me", authMiddleware, (req, res) => {
  res.json({
    message: "authenticated successfully",
    user: req.user,
  });
});

module.exports = router;

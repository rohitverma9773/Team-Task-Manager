const router = require("express").Router();
const authMiddleware = require("../middleware/authMiddleware");

const {
  signup,
  login,
  getProfile,
  getAllUsers,
} = require("../controllers/authController");

router.post("/signup", signup);
router.post("/login", login);
router.get("/profile", authMiddleware, getProfile);
router.get("/users", authMiddleware, getAllUsers);

module.exports = router;
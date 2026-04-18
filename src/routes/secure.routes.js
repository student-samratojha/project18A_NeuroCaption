const router = require("express").Router();
const {
  getAdminDashboard,
  getUserDashboard,
  deleteUser,
  restoreUser,
} = require("../controllers/secure.controller");
const {
  isAuthenticated,
  isUser,
  isAdmin,
} = require("../middleware/auth.middleware");
router.get("/admin", isAuthenticated, isAdmin, getAdminDashboard);
router.get("/user", isAuthenticated, isUser, getUserDashboard);
router.post("/delete", isAuthenticated, isAdmin, deleteUser);
router.post("/restore", isAuthenticated, isAdmin, restoreUser);
module.exports = router;

const router = require("express").Router();
const {
  getCaption,
  postCaption,
  deleteCaption,
} = require("../controllers/caption.controller");
const { isAuthenticated, isUser } = require("../middleware/auth.middleware");
const upload = require("../services/multer.service");

router.get("/", isAuthenticated, isUser, getCaption);

router.post("/", isAuthenticated, isUser, upload.single("image"), postCaption);

router.post("/delete", isAuthenticated, deleteCaption);

module.exports = router;

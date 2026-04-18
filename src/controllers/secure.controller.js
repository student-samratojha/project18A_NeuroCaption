const userModel = require("../db/models/user.model");
const auditModel = require("../db/models/audit.model");const captionModel = require("../db/models/caption.model");
const { auditLog } = require("./auth.controller");
async function getAdminDashboard(req, res) {
  try {
    const users = await userModel.find();
    const audits = await auditModel
      .find()
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .limit(20);
    const captions = await captionModel
      .find()
      .populate("userId", "name email")
      .sort({ createdAt: -1 })
      .limit(20);
    res.render("admin-dashboard", { users, audits, admin: req.user, captions });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
}

async function getUserDashboard(req, res) {
  try {
    const captions = await captionModel
      .find({ userId: req.user._id })
      .sort({ createdAt: -1 });
    res.render("dashboard", { user: req.user, captions });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
}

async function deleteUser(req, res) {
  try {
    const { id } = req.body;
    const user = await userModel.findById(id);
    if (!user) {
      await auditLog("Failed user deletion attempt - user not found", req);
      return res.status(404).json({ message: "User not found" });
    }
    user.isDeleted = true;
    await user.save();
    await auditLog("User deleted successfully", user, req);
    res.redirect("/secure/admin?success=1");
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
}

async function restoreUser(req, res) {
  try {
    const { id } = req.body;
    const user = await userModel.findById(id);
    if (!user) {
      await auditLog("Failed user restore attempt - user not found", req);
      return res.status(404).json({ message: "User not found" });
    }
    user.isDeleted = false;
    await user.save();
    await auditLog("User restored successfully", user, req);
    res.redirect("/secure/admin?success=1");
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = {
  getAdminDashboard,
  getUserDashboard,
  deleteUser,
  restoreUser,
};

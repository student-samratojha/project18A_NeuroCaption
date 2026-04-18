const captionModel = require("../db/models/caption.model");
const { auditLog } = require("./auth.controller");
const { generateCaptionFromImage } = require("../services/ai.service");
const fs = require("fs");

async function getCaption(req, res) {
  try {
    res.render("caption", { user: req.user });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
}

async function postCaption(req, res) {
  try {
    const imagePath = req.file ? req.file.path : null;

    if (!imagePath) {
      await auditLog("Failed caption generation - no image", req.user, req);
      return res.status(400).json({ message: "No image uploaded" });
    }

    // 👉 AI call from service
    const caption = await generateCaptionFromImage(imagePath);

    await captionModel.create({
      userId: req.user._id,
      image: imagePath,
      caption,
    });

    await auditLog("Caption generated", req.user, req);

    res.redirect("/secure/user?success=1");
  } catch (err) {
    console.log("Controller Error:", err);
    res.redirect("/secure/user?error_msg=Caption generation failed");
  }
}

async function deleteCaption(req, res) {
  try {
    const { id } = req.body;

    const caption = await captionModel.findById(id);

    if (!caption) {
      await auditLog("Delete failed - caption not found", req.user, req);
      return res.status(404).json({ message: "Caption not found" });
    }

    // 👉 auth check
    if (
      caption.userId.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      await auditLog("Delete failed - unauthorized", req.user, req);
      return res.status(401).json({ message: "Unauthorized" });
    }

    caption.isDeleted = true;
    await caption.save();

    await auditLog("Caption deleted", req.user, req);

    res.redirect(`/secure/${req.user.role}?success=1`);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = {
  getCaption,
  postCaption,
  deleteCaption,
};

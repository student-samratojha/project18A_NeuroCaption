const jwt = require("jsonwebtoken");
const userModel = require("../db/models/user.model");
async function isAuthenticated(req, res, next) {
  try {
    const token = req.cookies.token;
    if (!token) {
      res.clearCookie("token");
      console.log("No token");
      return res.redirect("/auth/login?login_again=1");
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findById(decoded.id);
    if (!user || user.isDeleted) {
      res.clearCookie("token");
        console.log("User not found or deleted");
      return res.redirect("/auth/login?login_again=1");
    }
    req.user = user;
    next();
  } catch (err) {
    res.clearCookie("token");
    console.log(err);
    res.redirect("/auth/login?login_again=1");
  }
}

async function isUser(req, res, next) {
  try {
    if (req.user && req.user.role === "user") {
      next();
    } else {
      res.clearCookie("token");
      res.redirect("/auth/login?forbidden=1");
    }
  } catch (err) {
    console.log(err);
    res.redirect("/auth/login?forbidden=1");
  }
}

async function isAdmin(req, res, next) {
  try {
    if (req.user && req.user.role === "admin") {
      next();
    } else {
      res.clearCookie("token");
      res.redirect("/auth/login?forbidden=1");
    }
  } catch (err) {
    console.log(err);
    res.redirect("/auth/login?forbidden=1");
  }
}

module.exports = {
  isAuthenticated,
  isUser,
  isAdmin,
};

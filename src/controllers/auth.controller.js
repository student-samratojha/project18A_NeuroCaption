const userModel = require("../db/models/user.model");
const auditModel = require("../db/models/audit.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
async function auditLog(action, user, req) {
  try {
    await auditModel.create({
      action,
      user: user._id || req.user._id || null,
      route: req.originalUrl,
      method: req.method,
      userAgent: req.headers["user-agent"],
      ip: req.ip,
    });
  } catch (err) {
    console.log(err);
  }
}

async function getRegister(req, res) {
  res.render("register");
}
async function postRegister(req, res) {
  try {
    const { name, email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (user) {
      await auditLog(
        "Failed registration attempt - user already exists",
        user,
        req,
      );
      return res.status(400).json({ message: "User already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await userModel.create({
      name,
      email,
      password: hashedPassword,
    });
    await auditLog("User registered successfully", newUser, req);
    res.redirect("/auth/login?success=1");
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
}

async function getLogin(req, res) {
  if (req.user && (req.user.role === "user" || req.user.role === "admin")) {
    return res.redirect(
      `/secure/${req.user.role}?Welcome back ${req.user.name}`,
    );
  }
  res.render("login");
}
async function postLogin(req, res) {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });

    if (!user) {
      await auditLog("Failed login attempt - user not found", req);
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      await auditLog("Failed login attempt - incorrect password", user, req);
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      },
    );
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 3600000,
    });
    await auditLog("User logged in successfully", user, req);
    res.redirect(`/secure/${user.role}?Welcome ${user.name}`);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
}

async function logout(req, res) {
  try {
    await auditLog("User logged out", req.user, req);
    res.clearCookie("token");
    res.redirect("/auth/login?logout=1");
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = {
  getRegister,
  postRegister,
  getLogin,
  logout,
  auditLog,
  postLogin,
};

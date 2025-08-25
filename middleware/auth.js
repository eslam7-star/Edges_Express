const { renderFile } = require("ejs");

// middleware/auth.js
module.exports.isAdmin = (req, res, next) => {
  if (req.session.user && req.session.user.role === "admin") {
    return next();
  }
  res.redirect("/auth/login");
};

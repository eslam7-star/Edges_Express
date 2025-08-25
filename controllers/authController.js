const Project = require("../models/Admin");

exports.auth = async (req, res) => {
  const { username, password } = req.body;
  const admin = await Admin.findOne({ username });

  if (!admin) {
    return res.render("auth/login", { error: "Invalid credentials" });
  }

  const valid = await bcrypt.compare(password, admin.password);
  if (!valid) {
    return res.render("auth/login", { error: "Invalid credentials" });
  }

  // login success
  req.session.user = { id: admin._id, username: admin.username, role: "admin" };
  res.redirect("/projects");

};


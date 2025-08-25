const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");



exports.auth = async (req, res) => {
  const { username, password } = req.body;
  const admins = await Admin.findOne({ username });

  if (!admins) {
    return res.render("login", { title : "login" ,error: "Invalid username" });
  }

  const valid = await bcrypt.compare(password, admins.password);
  if (!valid) {
    return res.render("login", { title : "login" , error: "Invalid password"+admins.password });
  }

  // login success
   req.session.user = { id: admins._id, username: admins.username, role: "admin" };
   res.redirect("/projects");

};


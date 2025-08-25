const express = require("express");
const router = express.Router();
const projectController = require("../controllers/projectController");



router.post('/login', projectController.getAllProjects);
router.get("/login", (req, res) => {
  res.render("login", { error : null , title: "login" });
});

// logout
router.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
});



module.exports = router;

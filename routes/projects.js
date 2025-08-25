const express = require("express");
const router = express.Router();
const projectController = require("../controllers/projectController");
const { isAdmin } = require("../middleware/auth");
const upload  = require("../middleware/upload");



router.get('/', projectController.getAllProjects);
router.get("/add",isAdmin, 
    (req, res) => {
  res.render('projectForm', { title: 'add a projects' });
});

router.post("/add",isAdmin, upload.single("image") ,projectController.createProject);

router.post("/update/:id", isAdmin,  upload.single("image"), projectController.updateProject);

router.post("/delete/:id", isAdmin, projectController.deleteProject);


router.get("/update/:id", isAdmin,  (req, res) => {
  res.render('projectForm', { title: 'edit a project' });
});


module.exports = router;

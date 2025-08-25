const express = require("express");
const router = express.Router();
const projectController = require("../controllers/projectController");
const { isAdmin } = require("../middleware/auth");
const upload  = require("../middleware/auth");



router.get('/', projectController.getAllProjects);
router.get("/add",isAdmin, 
    (req, res) => {
  res.render('projectForm', { title: 'add projects' });
});

router.post("/add",isAdmin, upload.single("image") ,projectController.createProject);

router.post("/update/:id", isAdmin,  upload.single("image"), projectController.updateProject);

router.post("/delete/:id", isAdmin, projectController.deleteProject);



module.exports = router;

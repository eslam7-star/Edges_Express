const express = require("express");
const router = express.Router();
const projectController = require("../controllers/projectController");
const { isAdmin } = require("../middleware/auth");
const upload  = require("../middleware/upload");
const Project = require("../models/Project");

router.get('/', projectController.getAllProjects);

router.get("/add", isAdmin, (req, res) => {
  res.render('projectForm', { project: null, title: 'Add a Project' });
});

router.post("/add", isAdmin, upload.single("image"), projectController.createProject);

router.get("/update/:id", isAdmin, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).send("Project not found");
    res.render('projectForm', { project, title: 'Edit a Project' });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error loading project");
  }
});

router.post("/update/:id", isAdmin, upload.single("image"), projectController.updateProject);

router.post("/delete/:id", isAdmin, projectController.deleteProject);

module.exports = router;

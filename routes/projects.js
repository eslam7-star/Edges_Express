const express = require("express");
const router = express.Router();
const projectController = require("../controllers/projectController");

// Public view
//router.get("/", projectController.getAllProjects);

// Admin CRUD
/*router.get("/new", projectController.newForm);
router.post("/new", projectController.createProject);
router.get("/edit/:id", projectController.editForm);
router.post("/edit/:id", projectController.updateProject);
router.get("/delete/:id", projectController.deleteProject);
*/

module.exports = router;

const Project = require("../models/Project");

exports.getAllProjects = async (req, res) => {
  const projects = await Project.find();
  const user = req.session.user || { role: "guest" };
  
  res.render("projects", { projects, user, title: "My Projects" });
};

exports.createProject = async (req, res) => {
  try {
    const { title, description, github } = req.body;
    const image = req.file ? "/images/" + req.file.filename : null;  

    await Project.create({
      title,
      description,
      githubLink,
      image,
    });

    res.redirect("/projects");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error creating project");
  }
};

exports.updateProject = async (req, res) => {
  try {
    const { title, description, github } = req.body;
    const updateData = { title, description, github };

    if (req.file) {
      updateData.image = "/images/" + req.file.filename;
    }

    await Project.findByIdAndUpdate(req.params.id, updateData);
    res.redirect("/projects");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error updating project");
  }
};

exports.deleteProject = async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.redirect("/projects");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting project");
  }
};

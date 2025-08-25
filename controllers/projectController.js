const Project = require("../models/Project");

exports.getAllProjects = async (req, res) => {
  const projects = await Project.find();
  const user = req.session.user || { role: "guest" };
  
  res.render("projects", { projects , user ,title: 'My Projects' });
};

exports.newForm = (req, res) => {
  res.render("projectForm", { project: {} });
};

exports.createProject = async (req, res) => {
  await Project.create(req.body);
  res.redirect("/projects");
};

exports.editForm = async (req, res) => {
  const project = await Project.findById(req.params.id);
  res.render("projectForm", { project });
};

exports.updateProject = async (req, res) => {
  await Project.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/projects");
};

exports.deleteProject = async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  res.redirect("/projects");
};

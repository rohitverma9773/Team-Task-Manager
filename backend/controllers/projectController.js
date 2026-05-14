const Project = require("../models/Project");

exports.createProject = async (req, res) => {
  try {
    const project = await Project.create({
      ...req.body,
      createdBy: req.user.id,
    });

    res.json(project);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find()
      .populate("members")
      .populate("createdBy");

    res.json(projects);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.updateProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate("members").populate("createdBy");

    res.json(project);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.deleteProject = async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: "Project deleted" });
  } catch (error) {
    res.status(500).json(error);
  }
};
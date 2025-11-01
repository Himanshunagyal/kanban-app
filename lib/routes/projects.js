const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const { verifyAuth } = require('../auth-middleware');

// Create a project
router.post('/', verifyAuth, async (req, res) => {
  try {
    const project = new Project({
      ...req.body,
      members: [req.user.id, ...(req.body.members || [])], // Include creator
    });
    await project.save();
    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get all projects
router.get('/', verifyAuth, async (req, res) => {
  try {
    const projects = await Project.find({ members: req.user.id })
      .populate('members', 'username email')
      .populate('team', 'name');
    res.json(projects);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get a single project
router.get('/:id', verifyAuth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('members', 'username email')
      .populate('team', 'name');
    if (!project) return res.status(404).json({ error: 'Project not found' });
    if (!project.members.includes(req.user.id)) {
      return res.status(403).json({ error: 'Unauthorized' });
    }
    res.json(project);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update a project
router.put('/:id', verifyAuth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ error: 'Project not found' });
    if (!project.members.includes(req.user.id)) {
      return res.status(403).json({ error: 'Unauthorized' });
    }
    Object.assign(project, req.body);
    await project.save();
    res.json(project);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete a project
router.delete('/:id', verifyAuth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ error: 'Project not found' });
    if (!project.members.includes(req.user.id)) {
      return res.status(403).json({ error: 'Unauthorized' });
    }
    await project.remove();
    res.json({ message: 'Project deleted' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
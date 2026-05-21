const express = require('express');
const { protect, admin } = require('../middleware/auth');
const Task = require('../models/Task');
const ActivityLog = require('../models/ActivityLog');

const router = express.Router();

router.use(protect);

// Helper function to log activity
const logActivity = async (action, userId, details) => {
  await ActivityLog.create({ action, user: userId, details });
};

// @route   POST /api/tasks
router.post('/', async (req, res) => {
  const { title, description } = req.body;
  try {
    const task = await Task.create({
      title,
      description,
      createdBy: req.user._id
    });
    await logActivity('Task creation', req.user._id, `Created task: ${task.title}`);
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/tasks
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/tasks/:id
router.put('/:id', async (req, res) => {
  const { title, description, status } = req.body;
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    // Users can only update their own tasks, but admins can update any task (if needed later)
    if (task.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    task.title = title || task.title;
    task.description = description !== undefined ? description : task.description;
    task.status = status || task.status;

    const updatedTask = await task.save();
    await logActivity('Task update', req.user._id, `Updated task: ${updatedTask.title}`);
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/tasks/:id
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    if (task.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await task.deleteOne();
    await logActivity('Task deletion', req.user._id, `Deleted task: ${task.title}`);
    res.json({ message: 'Task removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

const Task = require('../models/Task');

/*
 * @desc    Get tasks
 * @route   GET /api/tasks
 * @access  Private
 */
const getTasks = async (req, res) => {
    if (req.user.role === 'admin') {
        // Admin sees all tasks
        try {
            const tasks = await Task.find();
            res.status(200).json(tasks);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    } else {
        // User sees only their tasks
        try {
            const tasks = await Task.find({ userId: req.user.id });
            res.status(200).json(tasks);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
};

/*
 * @desc    Create task
 * @route   POST /api/tasks
 * @access  Private
 */
const createTask = async (req, res) => {
    if (!req.body.title) {
        return res.status(400).json({ message: 'Please add a title' });
    }

    try {
        const task = await Task.create({
            title: req.body.title,
            description: req.body.description,
            userId: req.user.id,
            status: req.body.status
        });
        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/*
 * @desc    Update task
 * @route   PUT /api/tasks/:id
 * @access  Private
 */
const updateTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        const { user } = req;

        // Check if user exists
        if (!user) {
            return res.status(401).json({ message: 'User not found' });
        }

        // Role-based access control for update
        if (task.userId.toString() !== user.id && user.role !== 'admin') {
            return res.status(401).json({ message: 'User not authorized' });
        }

        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json(updatedTask);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/*
 * @desc    Delete task
 * @route   DELETE /api/tasks/:id
 * @access  Private
 */
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        const { user } = req;

        if (!user) {
            return res.status(401).json({ message: 'User not found' });
        }

        // Role-based access control for delete
        if (task.userId.toString() !== user.id && user.role !== 'admin') {
            return res.status(401).json({ message: 'User not authorized' });
        }

        await task.deleteOne();

        res.status(200).json({ id: req.params.id });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
};

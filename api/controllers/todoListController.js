const mongoose = require('mongoose');
const Task = mongoose.model('Tasks');

// GET /tasks
exports.list_all_tasks = (req, res) => {
  Task.find({}, (err, task) => {
    if (err) return res.status(500).send(err);
    res.json(task);
  });
};

// POST /tasks
exports.create_a_task = (req, res) => {
  const newTask = new Task(req.body);

  newTask.save((err, task) => {
    if (err) return res.status(400).send(err);
    res.status(201).json(task);
  });
};

// GET /tasks/:taskId
exports.read_a_task = (req, res) => {
  Task.findById(req.params.taskId, (err, task) => {
    if (err) return res.status(500).send(err);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  });
};

// PUT /tasks/:taskId
exports.update_a_task = (req, res) => {
  Task.findOneAndUpdate(
    { _id: req.params.taskId },
    req.body,
    { new: true, runValidators: true },
    (err, task) => {
      if (err) return res.status(400).send(err);
      if (!task) return res.status(404).json({ message: 'Task not found' });
      res.json(task);
    }
  );
};

// DELETE /tasks/:taskId
exports.delete_a_task = (req, res) => {
  Task.deleteOne({ _id: req.params.taskId }, (err, result) => {
    if (err) return res.status(500).send(err);

    // Nếu không xoá được vì không tồn tại
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ message: 'Task successfully deleted' });
  });
};
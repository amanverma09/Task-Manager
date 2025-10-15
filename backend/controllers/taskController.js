import Task from "../models/taskModel.js";

export const createTask = async (req, res) => {
  const { title, description, dueDate, priority, assignedTo } = req.body;

  const task = await Task.create({
    title,
    description,
    dueDate,
    priority,
    assignedTo,
    createdBy: req.user._id,
  });

  res.status(201).json(task);
};

export const getTasks = async (req, res) => {
  const { page = 1, limit = 5 } = req.query;
  const tasks = await Task.find({ createdBy: req.user._id })
    .populate("assignedTo", "name email")
    .skip((page - 1) * limit)
    .limit(limit)
    .sort({ createdAt: -1 });

  const count = await Task.countDocuments({ createdBy: req.user._id });
  res.json({
    tasks,
    totalPages: Math.ceil(count / limit),
    currentPage: Number(page),
  });
};

export const getTaskById = async (req, res) => {
  const task = await Task.findById(req.params.id).populate(
    "assignedTo",
    "name email"
  );
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
};


export const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    // ✅ Only update fields present in req.body
    Object.keys(req.body).forEach((key) => {
      task[key] = req.body[key];
    });

    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

export const deleteTask = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  await task.deleteOne();
  res.json({ message: "Task deleted" });
};

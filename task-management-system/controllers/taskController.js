const mongoose = require("mongoose");
const Task = require("../models/taskModel");
const asyncHandler = require("../middleware/asyncHandler");

const allowedFields = ["title", "description", "status", "priority", "dueDate"];

const checkTaskId = (id) => mongoose.Types.ObjectId.isValid(id);

const getServerStatus = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Task Management API is running.",
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected"
  });
};

const createTask = asyncHandler(async (req, res) => {
  const { title, description, status, priority, dueDate } = req.body;

  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      success: false,
      message: "Title is required and must be a non-empty string."
    });
  }

  const task = await Task.create({ title, description, status, priority, dueDate });

  res.status(201).json({
    success: true,
    message: "Task created successfully.",
    data: task
  });
});

const getTasks = asyncHandler(async (req, res) => {
  const { status, priority, search, sort, page = 1, limit = 10 } = req.query;
  const filter = {};

  if (status) {
    if (!["Pending", "In Progress", "Completed"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status filter. Use Pending, In Progress, or Completed."
      });
    }
    filter.status = status;
  }

  if (priority) {
    if (!["Low", "Medium", "High"].includes(priority)) {
      return res.status(400).json({
        success: false,
        message: "Invalid priority filter. Use Low, Medium, or High."
      });
    }
    filter.priority = priority;
  }

  if (search) {
    filter.title = { $regex: search, $options: "i" };
  }

  const sortOptions = {
    latest: { createdAt: -1 },
    oldest: { createdAt: 1 },
    dueDate: { dueDate: 1 },
    "-dueDate": { dueDate: -1 }
  };

  if (sort && !sortOptions[sort]) {
    return res.status(400).json({
      success: false,
      message: "Invalid sort value. Use latest, oldest, dueDate, or -dueDate."
    });
  }

  const pageNumber = Number(page);
  const limitNumber = Number(limit);

  if (!Number.isInteger(pageNumber) || pageNumber < 1 ||
      !Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > 100) {
    return res.status(400).json({
      success: false,
      message: "page must be >= 1 and limit must be between 1 and 100."
    });
  }

  const total = await Task.countDocuments(filter);
  const tasks = await Task.find(filter)
    .sort(sortOptions[sort] || { createdAt: -1 })
    .skip((pageNumber - 1) * limitNumber)
    .limit(limitNumber);

  res.status(200).json({
    success: true,
    message: "Tasks retrieved successfully.",
    count: tasks.length,
    pagination: {
      total,
      page: pageNumber,
      limit: limitNumber,
      totalPages: Math.ceil(total / limitNumber)
    },
    data: tasks
  });
});

const getTaskById = asyncHandler(async (req, res) => {
  if (!checkTaskId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid task ID format." });
  }

  const task = await Task.findById(req.params.id);
  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found." });
  }

  res.status(200).json({
    success: true,
    message: "Task retrieved successfully.",
    data: task
  });
});

const updateTask = asyncHandler(async (req, res) => {
  if (!checkTaskId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid task ID format." });
  }

  const keys = Object.keys(req.body);
  const invalidFields = keys.filter((key) => !allowedFields.includes(key));

  if (invalidFields.length) {
    return res.status(400).json({
      success: false,
      message: "Request contains unsupported fields.",
      errors: invalidFields
    });
  }

  if (!keys.length) {
    return res.status(400).json({
      success: false,
      message: "Provide at least one field to update."
    });
  }

  if ("title" in req.body &&
      (typeof req.body.title !== "string" || !req.body.title.trim())) {
    return res.status(400).json({
      success: false,
      message: "Title must be a non-empty string."
    });
  }

  const task = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true, context: "query" }
  );

  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found." });
  }

  res.status(200).json({
    success: true,
    message: "Task updated successfully.",
    data: task
  });
});

const deleteTask = asyncHandler(async (req, res) => {
  if (!checkTaskId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid task ID format." });
  }

  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found." });
  }

  res.status(200).json({
    success: true,
    message: "Task deleted successfully.",
    data: task
  });
});

const getTaskStats = asyncHandler(async (req, res) => {
  const [total, pending, inProgress, completed] = await Promise.all([
    Task.countDocuments(),
    Task.countDocuments({ status: "Pending" }),
    Task.countDocuments({ status: "In Progress" }),
    Task.countDocuments({ status: "Completed" })
  ]);

  res.status(200).json({
    success: true,
    message: "Task summary retrieved successfully.",
    data: { total, pending, inProgress, completed }
  });
});

const getOverdueTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find({
    dueDate: { $lt: new Date() },
    status: { $ne: "Completed" }
  }).sort({ dueDate: 1 });

  res.status(200).json({
    success: true,
    message: "Overdue tasks retrieved successfully.",
    count: tasks.length,
    data: tasks
  });
});

module.exports = {
  getServerStatus,
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats,
  getOverdueTasks
};

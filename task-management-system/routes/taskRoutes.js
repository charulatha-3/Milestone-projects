const express = require("express");
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats,
  getOverdueTasks
} = require("../controllers/taskController");

const router = express.Router();

// Specific routes must appear before /:id.
router.get("/stats", getTaskStats);
router.get("/overdue", getOverdueTasks);

router.route("/")
  .post(createTask)
  .get(getTasks);

router.route("/:id")
  .get(getTaskById)
  .patch(updateTask)
  .delete(deleteTask);

module.exports = router;

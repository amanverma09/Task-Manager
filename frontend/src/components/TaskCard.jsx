import React from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api.js";

const priorityColors = {
  low: "bg-green-100 text-green-800",
  medium: "bg-yellow-100 text-yellow-800",
  high: "bg-red-100 text-red-800",
};

const TaskCard = ({ task, fetchTasks }) => {
  const navigate = useNavigate();

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      await api.delete(`/tasks/${task._id}`);
      fetchTasks();
    }
  };

  const toggleStatus = async () => {
    const newStatus = task.status === "pending" ? "completed" : "pending";
    try {
      await api.put(`/tasks/${task._id}`, {
        ...task,
        status: newStatus,
      });
      fetchTasks();
    } catch (error) {
      console.error(
        "Error updating task status:",
        error.response?.data || error.message
      );
    }
  };

  return (
    <div className="bg-white p-4 border-b-4 border-orange-400 rounded-xl shadow-2xl hover:shadow-lg transition relative">
      <span
        className={`absolute top-2 right-2 px-2 py-1 rounded ${
          priorityColors[task.priority]
        }`}
      >
        {task.priority}
      </span>
      <h3 className="text-lg font-bold mb-2">{task.title}</h3>
      <p className="mb-2">Due: {task.dueDate?.split("T")[0]}</p>
      <p className="mb-2">Status: {task.status}</p>
      <div className="flex gap-2 mt-3">
        <button
          className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
          onClick={() => navigate(`/tasks/${task._id}`)}
        >
          View
        </button>
        <button
          className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
          onClick={toggleStatus}
        >
          {task.status === "pending" ? "Complete" : "Pending"}
        </button>
        <button
          className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
          onClick={handleDelete}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;

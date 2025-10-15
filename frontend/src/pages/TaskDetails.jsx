import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api.js";

const TaskDetails = () => {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const { data } = await api.get(`/tasks/${id}`);
        console.log(data.task || data);
        setTask(data.task || data);
      } catch (err) {
        console.error(err.response?.data || err.message);
      }
    };
    fetchTask();
  }, [id]);

  if (!task) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">{task.title}</h2>
      <p className="mb-2">
        <strong>Description:</strong> {task.description}
      </p>
      <p className="mb-2">
        <strong>Due Date:</strong> {task.dueDate?.split("T")[0]}
      </p>
      <p className="mb-2">
        <strong>Priority:</strong> {task.priority}
      </p>
      <p className="mb-2">
        <strong>Status:</strong> {task.status}
      </p>
      <p className="mb-4">
        <strong>Assigned To:</strong> {task.assignedTo?.name || "Unassigned"}
      </p>
      <button
        className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        onClick={() => navigate(`/tasks/edit/${task._id}`)}
      >
        Edit Task
      </button>
    </div>
  );
};

export default TaskDetails;

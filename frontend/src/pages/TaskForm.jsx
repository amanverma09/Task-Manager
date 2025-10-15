import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/api.js";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const TaskForm = ({ editMode = false }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "medium",
    assignedTo: "",
  });

  const [users, setUsers] = useState([]);

  // 🔹 Load all users (for assign dropdown)
  useEffect(() => {
    const loadUsers = async () => {
      try {
        const { data } = await api.get("/users");
        setUsers(data);
      } catch (error) {
        console.error("Error loading users:", error);
        toast.error("Failed to load users");
      }
    };
    loadUsers();
  }, []);

  // 🔹 Load existing task (in edit mode)
  useEffect(() => {
    if (editMode && id) {
      const loadTask = async () => {
        try {
          const { data } = await api.get(`/tasks/${id}`);
          setForm({
            title: data.title,
            description: data.description,
            dueDate: data.dueDate?.split("T")[0] || "",
            priority: data.priority,
            assignedTo: data.assignedTo?._id || "",
          });
        } catch (err) {
          console.error(
            "Error loading task:",
            err.response?.data || err.message
          );
          toast.error("Failed to load task");
        }
      };
      loadTask();
    }
  }, [editMode, id]);

  // 🔹 Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editMode) {
        await api.put(`/tasks/${id}`, form);
        toast.success("✅ Task updated successfully!");
      } else {
        await api.post("/tasks", form);
        toast.success("🎉 Task created successfully!");
      }
      setTimeout(() => navigate("/"), 1500); // small delay for toast
    } catch (err) {
      console.error(err.response?.data || err.message);
      toast.error(err.response?.data?.message || "Something went wrong!");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      {/* 🔹 Toast Container */}
      <ToastContainer position="top-right" autoClose={2000} />

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded shadow-md w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          {editMode ? "Edit Task" : "Create New Task"}
        </h2>

        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full p-2 border rounded mb-4"
          required
        />

        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full p-2 border rounded mb-4"
        />

        <input
          type="date"
          value={form.dueDate}
          onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
          className="w-full p-2 border rounded mb-4"
        />

        <select
          value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value })}
          className="w-full p-2 border rounded mb-4"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <select
          value={form.assignedTo}
          onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
          className="w-full p-2 border rounded mb-4"
        >
          <option value="">Unassigned</option>
          {users.map((u) => (
            <option key={u._id} value={u._id}>
              {u.name} ({u.email})
            </option>
          ))}
        </select>

        <button className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition">
          {editMode ? "Update Task" : "Create Task"}
        </button>
      </form>
    </div>
  );
};

export default TaskForm;

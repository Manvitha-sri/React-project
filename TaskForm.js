import { useContext, useEffect, useState } from "react";
import { TaskContext } from "../context/TaskContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const TaskForm = ({ editMode = false, taskId }) => {
  const { fetchTasks, tasks } = useContext(TaskContext);
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (editMode) {
      const taskToEdit = tasks.find((t) => t.id === parseInt(taskId));
      if (taskToEdit) setTitle(taskToEdit.title);
    }
  }, [editMode, taskId, tasks]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editMode) {
      await axios.put(`http://localhost:3001/tasks/${taskId}`, {
        title,
      });
    } else {
      await axios.post("http://localhost:3001/tasks", {
        title,
      });
    }
    fetchTasks();
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Enter task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <button type="submit">{editMode ? "Update Task" : "Add Task"}</button>
    </form>
  );
};

export default TaskForm;

import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import axios from "axios";
import { Link } from "react-router-dom";

const TaskItem = ({ task }) => {
  const { fetchTasks } = useContext(TaskContext);

  const handleDelete = async () => {
    await axios.delete(`http://localhost:3001/tasks/${task.id}`);
    fetchTasks();
  };

  return (
    <li>
      {task.title}
      <Link to={`/edit/${task.id}`}>✏️</Link>
      <button onClick={handleDelete}>🗑️</button>
    </li>
  );
};

export default TaskItem;

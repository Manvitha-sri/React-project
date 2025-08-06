import TaskList from "../components/TaskList";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <h1>Task Manager</h1>
      <Link to="/add">Add New Task</Link>
      <TaskList />
    </div>
  );
};

export default Home;

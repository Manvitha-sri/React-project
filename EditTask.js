import TaskForm from "../components/TaskForm";
import { useParams } from "react-router-dom";

const EditTask = () => {
  const { id } = useParams();

  return (
    <div>
      <h2>Edit Task</h2>
      <TaskForm editMode={true} taskId={id} />
    </div>
  );
};

export default EditTask;

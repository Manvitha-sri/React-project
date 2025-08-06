const form = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const submitBtn = document.getElementById("submit-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editMode = false;
let editId = null;

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${task.title}
      <div>
        <button class="edit" onclick="editTask(${index})">Edit</button>
        <button class="delete" onclick="deleteTask(${index})">Delete</button>
      </div>
    `;
    taskList.appendChild(li);
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add or update task
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const title = taskInput.value.trim();
  if (title === "") return;

  if (editMode) {
    tasks[editId].title = title;
    editMode = false;
    editId = null;
    submitBtn.textContent = "Add Task";
  } else {
    tasks.push({ title });
  }

  taskInput.value = "";
  renderTasks();
});

// Edit task
function editTask(index) {
  taskInput.value = tasks[index].title;
  editMode = true;
  editId = index;
  submitBtn.textContent = "Update Task";
}

// Delete task
function deleteTask(index) {
  if (confirm("Are you sure to delete this task?")) {
    tasks.splice(index, 1);
    renderTasks();
  }
}

// Initial render
renderTasks();

let tasks = [];
let nextTaskId = 1;
let currentFilter = "all";

const taskInput = document.querySelector("#taskInput");
const addTaskBtn = document.querySelector("#addTaskBtn");
const taskList = document.querySelector("#taskList");
const taskItemTemplate = document.querySelector("#taskItemTemplate");
const tasksRemaining = document.querySelector("#tasksRemaining");
const clearCompletedBtn = document.querySelector("#clearCompletedBtn");
const filterBtns = document.querySelectorAll(".filter-btn");

function addTask() {
  const text = taskInput.value.trim();
  if (text === "") return;

  tasks.push({ id: nextTaskId, text, completed: false });
  nextTaskId += 1;

  taskInput.value = "";
  taskInput.focus();
  saveTasks();
  renderTasks();
}

function deleteTask(taskId) {
  tasks = tasks.filter((task) => task.id !== taskId);
  saveTasks();
  renderTasks();
}

function toggleComplete(taskId) {
  tasks = tasks.map((task) =>
    task.id === taskId ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

function clearCompleted() {
  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  renderTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function setFilter(filter) {
  currentFilter = filter;
  filterBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === filter);
  });
  renderTasks();
}

function getFilteredTasks() {
  if (currentFilter === "active") return tasks.filter((t) => !t.completed);
  if (currentFilter === "completed") return tasks.filter((t) => t.completed);
  return tasks;
}

function updateRemainingCount() {
  const count = tasks.filter((t) => !t.completed).length;
  tasksRemaining.textContent = `${count} task${count !== 1 ? "s" : ""} remaining`;
}

function renderTasks() {
  taskList.innerHTML = "";
  const filtered = getFilteredTasks();

  filtered.forEach((task) => {
    const taskItem = taskItemTemplate.content.firstElementChild.cloneNode(true);
    const checkbox = taskItem.querySelector(".task-checkbox");
    const taskText = taskItem.querySelector(".task-text");
    const deleteBtn = taskItem.querySelector(".delete-btn");

    taskText.textContent = task.text;
    checkbox.checked = task.completed;

    if (task.completed) {
      taskItem.classList.add("completed");
    }

    checkbox.addEventListener("change", () => toggleComplete(task.id));
    deleteBtn.addEventListener("click", () => deleteTask(task.id));

    taskList.appendChild(taskItem);
  });

  updateRemainingCount();
}

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addTask();
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => setFilter(btn.dataset.filter));
});

clearCompletedBtn.addEventListener("click", clearCompleted);


const savedTasks = localStorage.getItem("tasks");
if (savedTasks) {
  tasks = JSON.parse(savedTasks);
  nextTaskId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
} else {
  
  tasks = [
    { id: 1, text: "Design the ecommerce website", completed: false },
    { id: 2, text: "prepare for the exam", completed: false },
    { id: 3, text: "Update the project documentation", completed: true },
  ];
  nextTaskId = 4;
}

renderTasks();

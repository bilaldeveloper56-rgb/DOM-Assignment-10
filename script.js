// Elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const clearAllBtn = document.getElementById("clearAllBtn");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage or empty array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Task_1
addTaskBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (text === "") return alert("Task cannot be empty");
  tasks.push({ text, completed: false });
  taskInput.value = "";
  renderTasks();
  saveTasks();
});

// Task_2
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.classList.toggle("completed", task.completed);

    const span = document.createElement("span");
    span.textContent = task.text;
    span.addEventListener("click", () => {
      tasks[index].completed = !tasks[index].completed;
      renderTasks();
      saveTasks();
    });
    li.appendChild(span);

    const btnDiv = document.createElement("div");
    btnDiv.classList.add("task-buttons");

    // Task_3
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.classList.add("delete");
    delBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      renderTasks();
      saveTasks();
    });
    btnDiv.appendChild(delBtn);

    li.appendChild(btnDiv);
    taskList.appendChild(li);
  });
}

//  Task_4
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit");
    editBtn.addEventListener("click", () => {
      const newText = prompt("Edit Task", task.text);
      if (newText !== null && newText.trim() !== "") {
        tasks[index].text = newText.trim();
        renderTasks();
        saveTasks();
      }
    });
    btnDiv.appendChild(editBtn);

// Task_5
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Task_6
clearAllBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to delete all tasks?")) {
    tasks = [];
    renderTasks();
    localStorage.removeItem("tasks");
  }
});
renderTasks();
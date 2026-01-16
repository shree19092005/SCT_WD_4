const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
    <span onclick="toggleTask(this)">${taskText}</span>
    <button onclick="deleteTask(this)">X</button>
  `;

  taskList.appendChild(li);
  taskInput.value = "";
}

function toggleTask(task) {
  task.classList.toggle("completed");
}

function deleteTask(btn) {
  btn.parentElement.remove();
}
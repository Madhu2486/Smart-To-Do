const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");

  const taskSpan = document.createElement("span");
  taskSpan.innerText = taskText;

  const completeBtn = document.createElement("button");
  completeBtn.innerText = "Completed";

  completeBtn.addEventListener("click", function () {
    li.classList.toggle("completed");
  });

  const editBtn = document.createElement("button");
  editBtn.innerText = "✏️";

  editBtn.addEventListener("click", function () {
    const newText = prompt("Edit your task:", taskSpan.innerText);
    if (newText !== null && newText.trim() !== "") {
      taskSpan.innerText = newText.trim();
    }
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  editBtn.classList.add("edit-btn");

  deleteBtn.addEventListener("click", function () {
    li.remove();
  });

  li.appendChild(taskSpan);
  li.appendChild(completeBtn);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);
  taskInput.value = "";
}

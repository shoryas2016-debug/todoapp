// script.js

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskDescription = document.getElementById("taskDescription");
const taskList = document.getElementById("taskList");

taskForm.addEventListener("submit", function (e) {

  e.preventDefault();

  const title = taskInput.value.trim();
  const description = taskDescription.value.trim();

  if (title === "") return;

  // Create Task Item
  const li = document.createElement("li");
  li.classList.add("task-item");

  li.innerHTML = `
    <div class="task-top">
      <span class="task-title">${title}</span>
    </div>

    <p class="task-description">${description}</p>

    <div class="task-actions">
      <button class="complete-btn">Complete</button>
      <button class="delete-btn">✖</button>
    </div>
  `;

  // Complete Button
  const completeBtn = li.querySelector(".complete-btn");

  completeBtn.addEventListener("click", function () {

    li.classList.toggle("completed");

    if (li.classList.contains("completed")) {
      completeBtn.textContent = "Completed";
    } else {
      completeBtn.textContent = "Complete";
    }

  });

  // Delete Button
  const deleteBtn = li.querySelector(".delete-btn");

  deleteBtn.addEventListener("click", function () {

    li.remove();

  });

  // Add task to list
  taskList.prepend(li);

  // Reset Form
  taskForm.reset();

});
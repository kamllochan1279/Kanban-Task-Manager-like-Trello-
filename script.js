document.addEventListener("DOMContentLoaded", () => {
  loadTasks();
  enableDragAndDrop();
});

function addTask(columnId) {
  const taskText = prompt("Enter task:");
  if (!taskText) return;

  const task = { id: Date.now(), text: taskText };
  const tasks = getTasks(columnId);
  tasks.push(task);
  saveTasks(columnId, tasks);
  renderTasks(columnId);
}

function renderTasks(columnId) {
  const taskList = document.getElementById(columnId);
  taskList.innerHTML = "";

  const tasks = getTasks(columnId);
  tasks.forEach(task => {
    const div = document.createElement("div");
    div.classList.add("task");
    div.textContent = task.text;
    div.setAttribute("draggable", true);
    div.dataset.id = task.id;
    taskList.appendChild(div);
  });

  enableDragAndDrop();
}

function getTasks(columnId) {
  return JSON.parse(localStorage.getItem(columnId)) || [];
}

function saveTasks(columnId, tasks) {
  localStorage.setItem(columnId, JSON.stringify(tasks));
}

function loadTasks() {
  ["todo", "inprogress", "done"].forEach(renderTasks);
}

function enableDragAndDrop() {
  const tasks = document.querySelectorAll(".task");
  const lists = document.querySelectorAll(".task-list");

  tasks.forEach(task => {
    task.addEventListener("dragstart", () => {
      task.classList.add("dragging");
    });

    task.addEventListener("dragend", () => {
      task.classList.remove("dragging");
    });
  });

  lists.forEach(list => {
    list.addEventListener("dragover", e => {
      e.preventDefault();
      list.classList.add("drag-over");
      const dragging = document.querySelector(".dragging");
      list.appendChild(dragging);
    });

    list.addEventListener("dragleave", () => {
      list.classList.remove("drag-over");
    });

    list.addEventListener("drop", () => {
      list.classList.remove("drag-over");
      const columnId = list.id;
      const taskElements = list.querySelectorAll(".task");

      const tasks = [];
      taskElements.forEach(el => {
        tasks.push({ id: el.dataset.id, text: el.textContent });
      });
      saveTasks(columnId, tasks);
    });
  });
}

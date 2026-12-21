const STORAGE_KEY = "cse122-ex16-tasks";

const defaultTasks = [
  { id: 1, text: "Ôn tập HTML5 ngữ nghĩa và trợ năng", done: true },
  { id: 2, text: "Hoàn thành bài tập CSS Grid và Flexbox", done: false },
  { id: 3, text: "Thực hành quản lý trạng thái bằng JavaScript", done: false },
];

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const taskCounter = document.getElementById("task-counter");

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return [...defaultTasks];
    }
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [...defaultTasks];
  } catch {
    return [...defaultTasks];
  }
}

let tasks = loadTasks();

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Bỏ qua lỗi nếu trình duyệt chặn localStorage
  }
}

function updateCounter() {
  const remaining = tasks.filter((task) => !task.done).length;
  taskCounter.textContent = `Còn ${remaining} việc chưa hoàn thành`; }  function createTaskElement(task) { const li = document.createElement("li"); li.className = task.done ? "task-item done" : "task-item";  const toggleBtn = document.createElement("button"); toggleBtn.type = "button"; toggleBtn.className = "task-toggle"; toggleBtn.setAttribute("aria-pressed", String(task.done)); toggleBtn.addEventListener("click", () => toggleTask(task.id));  const box = document.createElement("span"); box.className = "checkbox-box"; box.setAttribute("aria-hidden", "true"); box.textContent = task.done ? "✓" : "";  const text = document.createElement("span"); text.className = "task-text"; text.textContent = task.text;  toggleBtn.append(box, text);  const deleteBtn = document.createElement("button"); deleteBtn.type = "button"; deleteBtn.className = "delete-btn"; deleteBtn.textContent = "Xoá"; deleteBtn.setAttribute("aria-label", `Xoá công việc: ${task.text}`);
  deleteBtn.addEventListener("click", () => deleteTask(task.id));

  li.append(toggleBtn, deleteBtn);
  return li;
}

function renderTasks() {
  taskList.textContent = "";

  if (tasks.length === 0) {
    emptyState.hidden = false;
  } else {
    emptyState.hidden = true;
    const fragment = document.createDocumentFragment();
    tasks.forEach((task) => {
      fragment.appendChild(createTaskElement(task));
    });
    taskList.appendChild(fragment);
  }

  updateCounter();
}

function addTask(rawText) {
  const text = rawText.trim();
  if (!text) {
    return;
  }

  const newTask = {
    id: Date.now(),
    text,
    done: false,
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, done: !task.done } : task
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  renderTasks();
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask(taskInput.value);
  taskInput.value = "";
  taskInput.focus();
});

renderTasks();
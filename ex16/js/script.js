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
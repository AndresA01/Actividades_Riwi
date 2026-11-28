const form = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const prioritySelect = document.querySelector("#priority-select");
const filterSelect = document.querySelector("#task-filter");
const taskList = document.querySelector("#task-list");
const feedback = document.querySelector("#task-feedback");
const pendingCount = document.querySelector("#pending-count");
const emptyState = document.querySelector("#empty-state");
const hoverHint = document.querySelector(".hover-hint");
const priorityNames = { low: "Baja", medium: "Media", high: "Alta" };
let tasks = [];
let nextId = 1;

function updatePendingCount() {
  const pending = tasks.filter((task) => !task.completed).length;
  pendingCount.textContent = `${pending} ${pending === 1 ? "tarea pendiente" : "tareas pendientes"}`;
}

function restoreHint() {
  hoverHint.textContent = "Pasa el cursor sobre una tarea para ver una pista.";
}

function renderTasks() {
  const filter = filterSelect.value;
  const visibleTasks = tasks.filter((task) => {
    if (filter === "pending") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  taskList.replaceChildren();
  visibleTasks.forEach((task) => {
    const item = document.createElement("li");
    const main = document.createElement("div");
    const title = document.createElement("p");
    const meta = document.createElement("div");
    const priority = document.createElement("span");
    const state = document.createElement("span");
    const actions = document.createElement("div");
    const completeButton = document.createElement("button");
    const deleteButton = document.createElement("button");
    item.className = "task-card";
    item.dataset.id = String(task.id);
    item.dataset.completed = String(task.completed);
    main.className = "task-main";
    title.className = "task-title";
    title.textContent = task.title;
    meta.className = "task-meta";
    priority.className = "priority-badge";
    priority.dataset.priority = task.priority;
    priority.textContent = `Prioridad ${priorityNames[task.priority]}`;
    state.className = "state-badge";
    state.textContent = task.completed ? "Completada" : "Pendiente";
    actions.className = "task-actions";
    completeButton.type = "button";
    completeButton.dataset.action = "complete";
    completeButton.textContent = task.completed ? "Completada" : "Completar";
    completeButton.disabled = task.completed;
    completeButton.setAttribute("aria-label", task.completed ? `Tarea completada: ${task.title}` : `Completar tarea: ${task.title}`);
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.dataset.action = "delete";
    deleteButton.textContent = "Eliminar";
    deleteButton.setAttribute("aria-label", `Eliminar tarea: ${task.title}`);
    main.append(title, meta);
    meta.append(priority, state);
    actions.append(completeButton, deleteButton);
    item.append(main, actions);
    item.addEventListener("mouseenter", () => {
      hoverHint.textContent = task.completed ? "Esta tarea ya está completada." : "Pulsa Completar cuando termines esta tarea.";
    });
    item.addEventListener("mouseleave", restoreHint);
    item.addEventListener("focusin", () => {
      hoverHint.textContent = task.completed ? "Esta tarea ya está completada." : "Pulsa Completar cuando termines esta tarea.";
    });
    item.addEventListener("focusout", restoreHint);
    taskList.append(item);
  });

  emptyState.hidden = visibleTasks.length > 0;
  if (tasks.length === 0) {
    emptyState.textContent = "Aún no hay tareas en tu lista.";
  } else if (visibleTasks.length === 0) {
    emptyState.textContent = filter === "pending" ? "No quedan tareas pendientes." : "Todavía no hay tareas completadas.";
  }
  updatePendingCount();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) {
    feedback.textContent = "Escribe una tarea antes de agregarla.";
    feedback.dataset.state = "error";
    taskInput.setAttribute("aria-invalid", "true");
    taskInput.focus();
    return;
  }
  tasks.push({ id: nextId, title, priority: prioritySelect.value, completed: false });
  nextId += 1;
  taskInput.value = "";
  taskInput.removeAttribute("aria-invalid");
  filterSelect.value = "all";
  feedback.textContent = `Se agregó la tarea: ${title}.`;
  feedback.dataset.state = "";
  restoreHint();
  renderTasks();
  taskInput.focus();
});

taskList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const item = button.closest(".task-card");
  const taskId = Number(item.dataset.id);
  const task = tasks.find((entry) => entry.id === taskId);
  if (!task) return;

  if (button.dataset.action === "complete") {
    task.completed = true;
    feedback.textContent = `Tarea completada: ${task.title}.`;
  } else {
    tasks = tasks.filter((entry) => entry.id !== taskId);
    feedback.textContent = `Tarea eliminada: ${task.title}.`;
  }
  feedback.dataset.state = "";
  restoreHint();
  renderTasks();
});

filterSelect.addEventListener("change", () => {
  restoreHint();
  renderTasks();
});

taskInput.addEventListener("input", () => {
  if (taskInput.value.trim()) taskInput.removeAttribute("aria-invalid");
});

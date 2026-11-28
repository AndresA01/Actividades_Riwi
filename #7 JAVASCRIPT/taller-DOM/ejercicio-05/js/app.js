const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const feedback = document.querySelector("#task-feedback");

function addTask() {
  const task = taskInput.value.trim();
  if (!task) {
    feedback.textContent = "Escribe una tarea antes de presionar Enter.";
    feedback.dataset.state = "error";
    return;
  }

  const item = document.createElement("li");
  item.textContent = task;
  taskList.prepend(item);
  feedback.textContent = `Se agregó: ${task}`;
  feedback.dataset.state = "";
  taskInput.value = "";
}

taskInput.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  event.preventDefault();
  addTask();
});

taskInput.addEventListener("input", () => {
  if (feedback.dataset.state === "error" && taskInput.value.trim()) {
    feedback.textContent = "Pulsa Enter para agregar la tarea.";
    feedback.dataset.state = "";
  }
});

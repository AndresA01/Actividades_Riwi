const counter = document.querySelector("#counter");
const incrementButton = document.querySelector("#increment-button");
const resetButton = document.querySelector("#reset-button");
const message = document.querySelector("#milestone-message");
const progress = document.querySelector(".progress-track");
const progressFill = document.querySelector("#progress-fill");
let clicks = 0;

function renderCounter() {
  const milestoneReached = clicks >= 10;
  const progressValue = Math.min(clicks, 10);
  counter.textContent = String(clicks);
  counter.dataset.milestone = milestoneReached ? "reached" : "";
  progress.setAttribute("aria-valuenow", String(progressValue));
  progressFill.style.width = `${progressValue * 10}%`;
  progressFill.dataset.milestone = milestoneReached ? "reached" : "";
  message.textContent = milestoneReached
    ? "¡Llegaste a 10 clics! El contador se puso verde."
    : clicks === 0
      ? "Haz clic para empezar."
      : `Llevas ${clicks} ${clicks === 1 ? "clic" : "clics"}.`;
}

incrementButton.addEventListener("click", () => {
  clicks += 1;
  renderCounter();
});

resetButton.addEventListener("click", () => {
  clicks = 0;
  renderCounter();
});

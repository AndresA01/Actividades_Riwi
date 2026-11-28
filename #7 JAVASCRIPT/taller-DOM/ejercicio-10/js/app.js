const buttons = document.querySelectorAll("[data-signal]");
const lights = document.querySelectorAll(".light");
const message = document.querySelector("#traffic-message");
const instructions = {
  red: "Detente",
  yellow: "Precaución",
  green: "Puedes avanzar",
};

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedSignal = button.dataset.signal;
    lights.forEach((light) => {
      const isSelected = light.dataset.color === selectedSignal;
      light.classList.toggle("is-on", isSelected);
      light.setAttribute("aria-label", `Luz ${isSelected ? "encendida" : "apagada"}: ${light.dataset.color}`);
    });
    buttons.forEach((control) => {
      control.setAttribute("aria-pressed", String(control === button));
    });
    message.textContent = instructions[selectedSignal];
    message.dataset.signal = selectedSignal;
  });
});

import { getRandomColor } from "./utils";

export default function initApp() {
  console.log("Hello world");
  const appButton = document.createElement("button");
  appButton.className = "button";
  appButton.textContent = "Изменить цвет страницы";
  document.body.append(appButton);
  appButton.addEventListener("click", (event) => {
    const color = getRandomColor();
    document.body.style.backgroundColor = color;
  });
}

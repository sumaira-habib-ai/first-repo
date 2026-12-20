const button = document.createElement("button");
button.textContent = "Click Me";
button.addEventListener("click", () => {
  alert("JavaScript is working in Version 2!");
});
document.querySelector(".card").appendChild(button);
const sideBtn = document.getElementById("sideBtn");
const closeBtn = document.getElementById("close-btn");
const mainContainer = document.querySelector(".main-container");

sideBtn.addEventListener("click", () => {
  closeBtn.classList.toggle("rotate");
  mainContainer.classList.toggle("collapsed");
});

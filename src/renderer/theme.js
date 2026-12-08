const themeBtn = document.getElementById("themeBtn");
const moonIcon = document.getElementById("moon-icon");
const sunIcon = document.getElementById("sun-icon");
const html = document.documentElement;

const savedTheme = localStorage.getItem("theme");

if (html.getAttribute("data-theme") === "dark") {
  sunIcon.style.display = "none";
  moonIcon.style.display = "";
} else if (html.getAttribute("data-theme") === "light") {
  sunIcon.style.display = "";
  moonIcon.style.display = "none";
}

if (savedTheme) {
  html.setAttribute("data-theme", savedTheme);
} else {
  html.setAttribute("data-theme", "dark");
}

themeBtn.addEventListener("click", () => {
  const currentTheme = html.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  if (html.getAttribute("data-theme") === "dark") {
    sunIcon.style.display = "none";
    moonIcon.style.display = "";
  } else if (html.getAttribute("data-theme") === "light") {
    sunIcon.style.display = "";
    moonIcon.style.display = "none";
  }
});

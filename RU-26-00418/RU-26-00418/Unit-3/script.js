// Show or hide the extra student details
const button = document.getElementById("toggleBtn");
const more = document.getElementById("more");

button.addEventListener("click", function () {
  more.hidden = !more.hidden;
  button.textContent = more.hidden ? "Show More" : "Show Less";
});

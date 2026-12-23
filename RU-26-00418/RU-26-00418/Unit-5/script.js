// Load the student details from student.json and show them on the page
function fillList(id, items) {
  const list = document.getElementById(id);
  items.forEach(function (item) {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

fetch("student.json")
  .then((response) => response.json())
  .then((student) => {
    document.getElementById("aboutText").textContent = student.about;
    fillList("educationList", student.education);
    fillList("skillList", student.skills);
  })
  .catch(() => {
    document.getElementById("aboutText").textContent =
      "Could not load student.json. Open this page with Live Server.";
  });

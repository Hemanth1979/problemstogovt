// ------------------- Submit a Problem -------------------
function submitProblem() {
  const title = document.getElementById("problemTitle").value.trim();
  const desc = document.getElementById("problemDesc").value.trim();

  if (!title || !desc) {
    alert("Please fill in both the title and description.");
    return;
  }

  // Get existing problems from localStorage
  const problems = JSON.parse(localStorage.getItem("problems") || "[]");

  // Add new problem
  problems.push({
    title,
    desc,
    date: new Date().toLocaleString()
  });

  // Save back to localStorage
  localStorage.setItem("problems", JSON.stringify(problems));

  // Clear form
  document.getElementById("problemTitle").value = "";
  document.getElementById("problemDesc").value = "";

  // Refresh displayed list
  displayProblems();
}

// ------------------- Display Problems -------------------
function displayProblems() {
  const problems = JSON.parse(localStorage.getItem("problems") || "[]");
  const container = document.getElementById("problemsList");
  container.innerHTML = ""; // Clear old content

  if (!container) return; // If element not found, do nothing

  if (problems.length === 0) {
    container.innerHTML = "<p>No problems submitted yet.</p>";
    return;
  }

  problems.forEach((problem, index) => {
    const div = document.createElement("div");
    div.classList.add("card");
    div.innerHTML = `
      <h3>${index + 1}. ${problem.title}</h3>
      <p>${problem.desc}</p>
      <small>Submitted on: ${problem.date}</small>
    `;
    container.appendChild(div);
  });
}

// ------------------- Page Initialization -------------------
window.onload = () => {
  // Check login
  if (typeof checkLogin === "function") checkLogin();

  // Display problems
  displayProblems();
};

// ------------------- Register User -------------------
function registerUser() {
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value.trim();

  // Email validation regex
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Password must be at least 8 characters, include a number and a special character
  const passwordPattern = /^(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;

  if (!name || !email || !password) {
    alert("Please fill all fields!");
    return;
  } else if (!emailPattern.test(email)) {
    alert("Please enter a valid email address!");
    return;
  } else if (!passwordPattern.test(password)) {
    alert("Password must be at least 8 characters long and include at least one number and one special character.");
    return;
  }

  // Save user in localStorage
  localStorage.setItem("user", JSON.stringify({ name, email, password }));
  alert("Registration successful!");
  window.location.href = "login.html";
}

// ------------------- Login User -------------------
function loginUser() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email || !password) {
    alert("Please fill all fields!");
    return;
  } else if (!emailPattern.test(email)) {
    alert("Please enter a valid email address!");
    return;
  }

  const user = JSON.parse(localStorage.getItem("user"));

  if (user && user.email === email && user.password === password) {
    localStorage.setItem("loggedIn", "true");
    alert("Login successful!");
    window.location.href = "submit.html";
  } else {
    alert("Invalid credentials!");
  }
}

// ------------------- Logout User -------------------
function logoutUser() {
  localStorage.removeItem("loggedIn");
  alert("Logged out!");
  window.location.href = "index.html";
}

// ------------------- Check if user is logged in -------------------
function checkLogin() {
  const loggedIn = localStorage.getItem("loggedIn");
  if (!loggedIn) {
    alert("You must be logged in to access this page.");
    window.location.href = "login.html";
  }
}

// Usuarios permitidos
const users = [
  { username: "admin", password: "admin123", role: "admin" },
  { username: "empleado1", password: "empleado123", role: "empleado" },
  { username: "empleado2", password: "empleado123", role: "empleado" },
  { username: "empleado3", password: "empleado123", role: "empleado" }
];

document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorMsg = document.getElementById("errorMsg");

  const user = users.find(u => u.username === username && u.password === password);

  if (user) {
    errorMsg.textContent = "";
    sessionStorage.setItem('sci_user', JSON.stringify({ username: user.username, role: user.role }));
    // Redirigimos al panel principal
    window.location.href = 'panel.html';
  } else {
    errorMsg.textContent = "Usuario o contraseña incorrectos.";
  }
});
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const errorMessage = document.getElementById("error-message");

  try {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      errorMessage.textContent = data.message || "Erro ao fazer login.";
      return;
    }

    // Salva token e usuário
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    // Redireciona de acordo com o tipo de usuário
    if (data.user.role === "admin") {
      window.location.href = "produtos.html"; // vai para o painel principal
    } else {
      window.location.href = "produtos.html";
    }
  } catch (err) {
    errorMessage.textContent = "Erro de conexão com o servidor.";
  }
}
async function carregarProdutos() {
  const token = localStorage.getItem("token");
  const listContainer = document.getElementById("product-list");

  if (!token) {
    window.location.href = "index.html";
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/products", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const produtos = await res.json();

    listContainer.innerHTML = produtos.map(p => `
      <div class="produto-card">
        <h3>${p.name}</h3>
        <p>${p.description || ""}</p>
        <p>💰 Base: R$ ${p.priceBase.toFixed(2)}</p>
        <p>💵 À vista: R$ ${p.priceCash.toFixed(2)}</p>
        <p>📦 Estoque: ${p.stock}</p>
      </div>
    `).join("");
  } catch (error) {
    listContainer.innerHTML = "<p>Erro ao carregar produtos.</p>";
  }
}

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "index.html";
}

carregarProdutos();

// Mostra botão do admin se o usuário tiver a role "admin"
window.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user && user.role === "admin") {
    document.getElementById("admin-btn").style.display = "inline-block";
  }
});

function irParaAdmin() {
  window.location.href = "admin.html";
}
const API_URL = "http://localhost:5000/api/products";

// 🧠 Carrega produtos na tabela (com filtros e busca)
async function carregarProdutos() {
  const token = localStorage.getItem("token");
  if (!token) {
    window.location.href = "index.html";
    return;
  }

  // 🔍 Coleta os filtros da interface
  const busca = document.getElementById("busca")?.value || "";
  const ordenar = document.getElementById("ordenar")?.value || "";
  const filtroEstoque = document.getElementById("filtroEstoque")?.value || "";

  // 🔗 Monta a URL com query params
  const url = new URL(API_URL);
  if (busca) url.searchParams.append("search", busca);
  if (ordenar) url.searchParams.append("sortBy", ordenar);
  if (filtroEstoque) url.searchParams.append("minStock", filtroEstoque);

  try {
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const produtos = await res.json();
    const tbody = document.querySelector("#tabela-produtos tbody");
    tbody.innerHTML = "";

    // 🧾 Monta as linhas da tabela
    produtos.forEach((p) => {
      const row = document.createElement("tr");
      row.innerHTML = `
  <td>${p.idProduto}</td>
  <td>${p.name}</td>
  <td>R$ ${p.priceBase.toFixed(2)}</td>
  <td>R$ ${p.priceCash.toFixed(2)}</td>
  <td>${p.stock}</td>
  <td>
    <button onclick="editarProduto('${p._id}', '${p.idProduto}', '${p.name}', ${p.priceBase}, ${p.stock})">✏️</button>
    <button onclick="excluirProduto('${p._id}')">🗑️</button>
  </td>
`;
      tbody.appendChild(row);
    });
  } catch (err) {
    console.error("Erro ao carregar produtos:", err);
  }
}


// ➕ Adicionar produto
async function adicionarProduto() {
  const token = localStorage.getItem("token");

  const idProduto = document.getElementById("idProduto").value.trim();
  const nome = document.getElementById("nome").value.trim();
  const preco = parseFloat(document.getElementById("preco").value);
  const estoqueLoja1 = parseInt(document.getElementById("estoqueLoja1").value) || 0;
  const estoqueLoja5 = parseInt(document.getElementById("estoqueLoja5").value) || 0;
  const msg = document.getElementById("mensagem");

// ✏️ Editar produto
async function editarProduto(id, idProduto, nome, preco, estoque1, estoque5) {
  const novoNome = prompt("Novo nome do produto:", nome);
  if (novoNome === null) return;

  const novoPreco = prompt("Novo preço base:", preco);
  if (novoPreco === null) return;

  const novoEstoque1 = prompt("Novo estoque da Loja 1:", estoque1);
  if (novoEstoque1 === null) return;

  const novoEstoque5 = prompt("Novo estoque da Loja 5:", estoque5);
  if (novoEstoque5 === null) return;

  const token = localStorage.getItem("token");

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        idProduto,
        name: novoNome,
        priceBase: parseFloat(novoPreco),
        estoqueLoja1: parseInt(novoEstoque1),
        estoqueLoja5: parseInt(novoEstoque5),
      }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("✅ Produto atualizado com sucesso!");
      carregarProdutos();
    } else {
      alert("⚠️ Erro ao atualizar produto: " + (data.message || "Erro desconhecido."));
    }
  } catch (err) {
    console.error("Erro ao atualizar produto:", err);
    alert("❌ Erro de conexão com o servidor.");
  }
}

  // 🔍 Validação simples
  if (!idProduto || !nome || isNaN(preco)) {
    msg.textContent = "⚠️ Preencha ID, nome e preço corretamente.";
    return;
  }

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        idProduto,
        name: nome,
        priceBase: preco,
        estoqueLoja1,
        estoqueLoja5,
      }),
    });

    const data = await res.json();

    if (res.ok) {
      msg.textContent = "✅ Produto adicionado com sucesso!";
      // limpa campos após adicionar
      document.getElementById("idProduto").value = "";
      document.getElementById("nome").value = "";
      document.getElementById("preco").value = "";
      document.getElementById("estoqueLoja1").value = "";
      document.getElementById("estoqueLoja5").value = "";
      carregarProdutos();
    } else {
      msg.textContent = "⚠️ Erro: " + (data.message || "Falha ao adicionar produto");
    }
  } catch (err) {
    console.error("Erro ao adicionar produto:", err);
    msg.textContent = "❌ Erro de conexão com o servidor.";
  }
}
// ✏️ Atualizar campo direto na tabela
async function atualizarCampo(id, campo, valor) {
  const token = localStorage.getItem("token");
  if (!valor || isNaN(valor)) {
    alert("Digite um valor numérico válido.");
    carregarProdutos();
    return;
  }

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ [campo]: parseFloat(valor) }),
    });

    if (res.ok) {
      console.log(`✅ ${campo} atualizado para o produto ${id}`);
      carregarProdutos(); // Atualiza valores recalculados
    } else {
      alert("❌ Erro ao atualizar o produto!");
    }
  } catch {
    alert("Erro de conexão!");
  }
}

// 🗑️ Excluir produto
async function excluirProduto(id) {
  if (!confirm("Tem certeza que deseja excluir este produto?")) return;

  const token = localStorage.getItem("token");
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res.ok) {
      alert("🗑️ Produto removido!");
      carregarProdutos();
    } else {
      alert("❌ Erro ao remover produto!");
    }
  } catch {
    alert("Erro de conexão!");
  }
}

// 🚪 Logout
function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "index.html";
}

// 🚀 Inicialização
carregarProdutos();


window.excluirProduto = excluirProduto;
window.adicionarProduto = adicionarProduto;
window.logout = logout;

// 📦 Importar arquivo Excel e atualizar estoque
async function importarExcel() {
  const token = localStorage.getItem("token");
  const fileInput = document.getElementById("excelFile");
  const msg = document.getElementById("mensagemExcel");

  if (!fileInput.files.length) {
    msg.textContent = "⚠️ Selecione um arquivo Excel primeiro.";
    return;
  }

  const formData = new FormData();
  formData.append("file", fileInput.files[0]);

  try {
    msg.textContent = "⏳ Enviando arquivo e atualizando estoque...";

    const res = await fetch("http://localhost:5000/api/excel/importar", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const data = await res.json();

    if (res.ok) {
      msg.textContent = `✅ Estoque atualizado com sucesso! ${data.atualizados} produtos atualizados. (${data.ignorados} ignorados)`;
      carregarProdutos();
    } else {
      msg.textContent = `❌ Erro: ${data.message}`;
    }
  } catch (err) {
    console.error("Erro ao importar Excel:", err);
    msg.textContent = "❌ Erro de conexão com o servidor.";
  }
}
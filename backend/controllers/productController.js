import Product from "../models/Product.js";

// 🆕 Criar novo produto
export const createProduct = async (req, res) => {
  try {
    const { idProduto, name, description, priceBase, stock } = req.body;

    if (!idProduto || !name || !priceBase) {
      return res.status(400).json({ message: "Preencha ID, nome e preço base." });
    }

    const produtoExistente = await Product.findOne({ idProduto });
    if (produtoExistente) {
      return res.status(400).json({ message: "Produto já existe com este ID." });
    }

    const newProduct = new Product({
      idProduto,
      name,
      description: description || "",
      priceBase: parseFloat(priceBase),
      stock: parseInt(stock) || 0,
    });

    await newProduct.save();
    res.status(201).json({ message: "Produto criado com sucesso!", product: newProduct });
  } catch (error) {
    res.status(500).json({ message: "Erro ao criar produto", error: error.message });
  }
};

// 🔍 Listar todos os produtos
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Erro ao listar produtos", error: error.message });
  }
};

// ✏️ Atualizar um produto (individual)
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, priceBase, stock } = req.body;

    const updated = await Product.findByIdAndUpdate(
      id,
      {
        name,
        description,
        priceBase: parseFloat(priceBase),
        priceCash: parseFloat(priceBase) * 1.2,
        stock: parseInt(stock),
      },
      { new: true }
    );

    res.json({ message: "Produto atualizado com sucesso!", updated });
  } catch (error) {
    res.status(500).json({ message: "Erro ao atualizar produto", error: error.message });
  }
};

// 🗑️ Deletar produto
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    await Product.findByIdAndDelete(id);
    res.json({ message: "Produto removido com sucesso!" });
  } catch (error) {
    res.status(500).json({ message: "Erro ao remover produto", error: error.message });
  }
};

// 📦 Atualizar produtos em massa (estoque + preço)
export const atualizarEstoqueEmMassa = async (req, res) => {
  try {
    const { produtos } = req.body; // [{ idProduto, stock, priceBase }, ...]

    if (!Array.isArray(produtos)) {
      return res.status(400).json({ message: "Formato inválido de dados." });
    }

    let atualizados = 0;
    let ignorados = [];

    for (const item of produtos) {
      // Aceita diferentes nomes de colunas (Excel ou JSON)
      const id =
        String(item.idProduto || item["Id Produto"] || item["id"] || "").trim();

      const estoque = parseFloat(
        String(item.stock || item["Estoque Atual"] || 0).replace(",", ".")
      );

      const precoBase = parseFloat(
        String(item.priceBase || item["Preco Venda 1"] || 0).replace(",", ".")
      );

      if (!id || isNaN(precoBase)) {
        ignorados.push(item);
        continue;
      }

      const produto = await Product.findOne({ idProduto: id });
      if (produto) {
        produto.stock = estoque || 0;
        produto.priceBase = precoBase;
        produto.priceCash = precoBase * 1.2;
        await produto.save();
        atualizados++;
      } else {
        ignorados.push(item);
      }
    }

    res.json({
      message: "Atualização de estoque e preços concluída.",
      atualizados,
      ignorados: ignorados.length,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erro ao atualizar produtos em massa",
      error: error.message,
    });
  }
};
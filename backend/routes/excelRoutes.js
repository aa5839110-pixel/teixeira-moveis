import express from "express";
import multer from "multer";
import XLSX from "xlsx";
import Product from "../models/Product.js";
import { verifyToken, verifyAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// 📦 Importar Excel e atualizar estoque
router.post("/importar", verifyToken, verifyAdmin, upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Nenhum arquivo enviado." });
    }

    const workbook = XLSX.readFile(req.file.path);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = XLSX.utils.sheet_to_json(sheet);

    let atualizados = 0;
    let ignorados = [];

    for (const item of data) {
  // ⚙️ Extrai dados conforme sua planilha
  const id = String(item["Id Produto"] || item["id"] || item["ID"] || "").trim();
  const estoque = parseInt(
    String(item["Estoque Atual"] || "0").replace(",", ".")
  );
  const precoBase = parseFloat(
    String(item["Preco Venda 1"] || "0").replace(",", ".")
  );

  if (!id || isNaN(precoBase)) {
    ignorados.push(item);
    continue;
  }

  // 🔎 Encontra o produto no banco
  let produto = await Product.findOne({ idProduto: id });

  if (produto) {
    // 🧮 Atualiza estoque e preço
    produto.stock = estoque || 0;
    produto.priceBase = precoBase;
    produto.priceCash = precoBase * 1.2;
    await produto.save();
    atualizados++;
  } else {
    // 🆕 Cria produto novo se não existir
    produto = new Product({
      idProduto: id,
      name: item["Nome"] || `Produto ${id}`,
      priceBase: precoBase,
      priceCash: precoBase * 1.2,
      stock: estoque || 0,
    });
    await produto.save();
    atualizados++;
  }
}

    res.json({
      message: "Atualização de estoque concluída!",
      atualizados,
      ignorados: ignorados.length,
    });
  } catch (error) {
    console.error("❌ Erro ao importar Excel:", error);
    res.status(500).json({ message: "Erro ao importar arquivo", error: error.message });
  }
});

export default router;
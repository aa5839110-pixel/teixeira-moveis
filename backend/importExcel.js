import mongoose from "mongoose";
import XLSX from "xlsx";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

// 🔗 Conecta ao MongoDB
const MONGO_URI = process.env.MONGO_URI;
await mongoose.connect(MONGO_URI);
console.log("✅ Conectado ao MongoDB");

// 📘 Lê o arquivo Excel (coloque 'produtos.xlsx' na raiz do projeto)
const workbook = XLSX.readFile("./produtos.xlsx");
const sheetName = workbook.SheetNames[0];
const sheet = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

console.log(`📦 ${sheet.length} produtos encontrados na planilha.`);

// 🧮 Processa e importa os produtos
for (const item of sheet) {
  const id = item["id"];
  const name = item["nome"];
  const stock = Number(item["estoque atual"]) || 0;
  const priceBase = Number(item["preço venda 1"]) || 0;
  const priceCash = priceBase * 1.2;

  if (!name || !priceBase) {
    console.log(`⚠️ Produto ignorado (dados incompletos): ${JSON.stringify(item)}`);
    continue;
  }

  // Cria o produto no banco
  const newProduct = new Product({
    name,
    description: `Código interno: ${id || "N/A"}`,
    priceBase,
    priceCash,
    stock,
  });

  await newProduct.save();
  console.log(`✅ Produto importado: ${name}`);
}

console.log("🎉 Importação concluída com sucesso!");
await mongoose.disconnect();
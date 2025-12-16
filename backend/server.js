// Importa dependências
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// Configura variáveis de ambiente
dotenv.config();

// Inicializa o app Express
const app = express();

// Middlewares básicos
app.use(express.json()); // permite JSON no corpo das requisições
app.use(cors());         // libera acesso de outros domínios (ex: frontend)

// Porta e URI do banco (vindas do .env)
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Função para conectar ao banco
async function connectDB() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Conectado ao MongoDB com sucesso!");
  } catch (error) {
    console.error("❌ Erro ao conectar ao MongoDB:", error.message);
    process.exit(1); // encerra se der erro na conexão
  }
}

// Rota de teste
app.get("/", (req, res) => {
  res.send("🚀 Servidor Teixeira Móveis rodando com sucesso!");
});

// Inicia o servidor
app.listen(PORT, () => {
  connectDB();
  console.log(`🌐 Servidor rodando na porta ${PORT}`);
});

import authRoutes from "./routes/auth.js";

// abaixo do app.use(cors());
app.use("/api/auth", authRoutes);
import productRoutes from "./routes/productRoutes.js";

// ...
app.use("/api/products", productRoutes);

import excelRoutes from "./routes/excelRoutes.js";
app.use("/api/excel", excelRoutes);
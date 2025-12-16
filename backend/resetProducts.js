import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("Conectado ao MongoDB");
    const result = await Product.deleteMany({});
    console.log(`Produtos removidos: ${result.deletedCount}`);
    process.exit();
  })
  .catch((err) => {
    console.error("Erro ao conectar:", err);
    process.exit(1);
  });
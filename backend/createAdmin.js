import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import User from "./models/User.js"; // seu modelo de usuário

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

await mongoose.connect(MONGO_URI);
console.log("✅ Conectado ao MongoDB");

// 🔧 Dados do admin — você pode editar aqui
const adminEmail = "aa5839110@gmail.com";
const adminPassword = "junior.9915";
const adminName = "Administrador";

const existingAdmin = await User.findOne({ email: adminEmail });

if (existingAdmin) {
  console.log("⚠️ Um admin com este e-mail já existe.");
} else {
  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  const adminUser = new User({
    name: adminName,
    email: adminEmail,
    password: hashedPassword,
    role: "admin",
  });

  await adminUser.save();
  console.log(`🎉 Admin criado com sucesso!\n📧 Email: ${adminEmail}\n🔑 Senha: ${adminPassword}`);
}

await mongoose.disconnect();
console.log("🚪 Conexão encerrada.");
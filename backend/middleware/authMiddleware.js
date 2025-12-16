import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

// Middleware para verificar se o token é válido
export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Verifica se o header contém "Bearer token"
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Acesso negado. Token não fornecido." });
  }

  const token = authHeader.split(" ")[1]; // pega só o token
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // adiciona os dados do usuário à requisição
    next();
  } catch (error) {
    return res.status(403).json({ message: "Token inválido ou expirado." });
  }
};

// Middleware para verificar se é administrador
export const verifyAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Acesso negado. Apenas administradores podem realizar esta ação." });
  }
  next();
};
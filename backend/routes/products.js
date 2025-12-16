import express from "express";
import {
  createProduct,
  getProducts,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import { verifyToken, verifyAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Rotas
router.get("/", verifyToken, getProducts); // qualquer usuário logado pode ver
router.post("/", verifyToken, verifyAdmin, createProduct); // apenas admin
router.put("/:id", verifyToken, verifyAdmin, updateProduct); // apenas admin
router.delete("/:id", verifyToken, verifyAdmin, deleteProduct); // apenas admin

export default router;
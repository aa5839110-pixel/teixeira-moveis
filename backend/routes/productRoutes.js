import express from "express";
import {
  createProduct,
  getProducts,
  updateProduct,
  deleteProduct,
  atualizarEstoqueEmMassa,
} from "../controllers/productController.js";
import { verifyToken, verifyAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", verifyToken, getProducts);
router.post("/", verifyToken, verifyAdmin, createProduct);
router.put("/:id", verifyToken, verifyAdmin, updateProduct);
router.delete("/:id", verifyToken, verifyAdmin, deleteProduct);

// Atualizar estoque e preços em massa (via JSON ou Excel)
router.put("/", verifyToken, verifyAdmin, atualizarEstoqueEmMassa);

export default router;
import express from "express";
import {
  addProduct,
  deleteProduct,
  getAllProducts,
  getProductById,
  updateProduct,
} from "../services/productService";
import validateJWT from "../middleware/validateJWT";
import allowedTo from "../middleware/allowedTo";

const router = express.Router();

router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.post("/", validateJWT, allowedTo , addProduct);
router.put("/:id", validateJWT, allowedTo , updateProduct);
router.delete("/:id", validateJWT, allowedTo , deleteProduct);

export default router;

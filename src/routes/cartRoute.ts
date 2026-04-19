import express from "express";
import {
  getCart,
  addItemToCart,
  updateItemInCart,
  deleteItemInCart,
  clearCart,
  checkout,
} from "../services/cartService";
import validateJWT from "../middleware/validateJWT";

const router = express.Router();

router.get("/", validateJWT, getCart);
router.post("/", validateJWT, addItemToCart);
router.put("/:productId", validateJWT, updateItemInCart);
router.delete("/:productId", validateJWT, deleteItemInCart);
router.delete("/", validateJWT, clearCart);
router.post("/checkout", validateJWT, checkout);

export default router;
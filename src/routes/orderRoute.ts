import express from "express";
import { getOrders, getOrderById } from "../services/orderService";
import validateJWT from "../middleware/validateJWT";

const router = express.Router();

router.get("/", validateJWT, getOrders);
router.get("/:id", validateJWT, getOrderById);

export default router;
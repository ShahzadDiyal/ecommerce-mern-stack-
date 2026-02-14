import express from "express";
import {
  createOrder,
  getOrderById,
  updateOrderToPaid,
  updateOrderStatus,
  getMyOrders,
  getOrders
} from "../controllers/orderController.js";
import { protect, admin } from "../middleware/authMiddleware.js";
// import { admin } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.route("/")
  .post( protect, createOrder)
  .get(protect, admin, getOrders);

router.get("/myorders", protect, getMyOrders);

router.route("/:id")
  .get(protect, getOrderById);

router.put("/:id/pay", protect, updateOrderToPaid);
router.put("/:id/status", protect, admin, updateOrderStatus);

export default router;
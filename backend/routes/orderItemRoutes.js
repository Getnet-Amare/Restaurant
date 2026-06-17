const express = require("express");
const router = express.Router();

const {
  getOrderItems,
  getOrderItemsByOrder,
  createOrderItem,
  updateOrderItem,
  deleteOrderItem,
} = require("../controllers/OrderItemController");

// READ all
router.get("/", getOrderItems);

// READ by orderId
router.get("/order/:orderId", getOrderItemsByOrder);

// CREATE
router.post("/", createOrderItem);

// UPDATE
router.put("/:id", updateOrderItem);

// DELETE
router.delete("/:id", deleteOrderItem);

module.exports = router;

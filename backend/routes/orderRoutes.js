const express = require("express");
const router = express.Router();

const {
  getOrders,
  createOrder,
  updateOrder,
  deleteOrder,
} = require("../controllers/OrderController");

// READ
router.get("/", getOrders);

// CREATE
router.post("/", createOrder);

// UPDATE
router.put("/:id", updateOrder);

// DELETE
router.delete("/:id", deleteOrder);

module.exports = router;

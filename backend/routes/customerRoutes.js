const express = require("express");
const router = express.Router();

const {
  getCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} = require("../controllers/customerController");

// READ
router.get("/", getCustomers);

// CREATE
router.post("/", createCustomer);

// UPDATE
router.put("/:id", updateCustomer);

// DELETE
router.delete("/:id", deleteCustomer);

module.exports = router;

const express = require("express");
const router = express.Router();

const {
  getTableAssigns,
  createTableAssign,
  updateTableAssign,
  deleteTableAssign,
} = require("../controllers/tableController");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
// READ
router.get("/", getTableAssigns);

// CREATE
router.post("/", auth, role("admin", "waiter"), createTableAssign);

// UPDATE
router.put("/:id", auth, role("admin", "waiter"), updateTableAssign);

// DELETE
router.delete("/:id", auth, role("admin"), deleteTableAssign);

module.exports = router;

const express = require("express");
const router = express.Router();
// const router = require("express").Router();

const {
  getStaffs,
  createStaff,
  updateStaff,
  deleteStaff,
} = require("../controllers/staffController");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// PUBLIC (REGISTER - NO TOKEN)
router.post("/", createStaff);

// PROTECTED ROUTES
router.get("/", auth, role("admin"), getStaffs);
router.put("/:id", auth, role("admin"), updateStaff);
router.delete("/:id", auth, role("admin"), deleteStaff);

module.exports = router;

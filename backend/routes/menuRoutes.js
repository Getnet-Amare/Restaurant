const express = require("express");
const router = express.Router();

const {
  getMenus,
  createMenu,
  updateMenu,
  deleteMenu,
  toggleMenuStatus,
} = require("../controllers/MenuController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
// READ
router.get("/", getMenus);

// CREATE
router.post("/", createMenu);
router.patch("/toggle/:id", toggleMenuStatus);

// UPDATE
router.put("/:id", updateMenu);

// DELETE
router.delete("/:id", deleteMenu);

module.exports = router;

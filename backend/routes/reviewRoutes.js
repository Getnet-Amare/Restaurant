const express = require("express");
const router = express.Router();

const {
  createReview,
  getReviews,
  getReviewById,
  updateReview,
  deleteReview,
} = require("../controllers/reviewController");

router.post("/", createReview); // CREATE
router.get("/", getReviews); // READ ALL
router.get("/:id", getReviewById); // READ ONE
router.put("/:id", updateReview); // UPDATE
router.delete("/:id", deleteReview); // DELETE

module.exports = router;

const Review = require("../models/Review");

// ✅ CREATE REVIEW
const createReview = async (req, res) => {
  try {
    const { order, rating, comment } = req.body;

    // prevent duplicate review per order
    const existing = await Review.findOne({ order });
    if (existing) {
      return res
        .status(400)
        .json({ message: "Review already exists for this order" });
    }

    const review = new Review({
      order,
      rating,
      comment,
    });

    await review.save();

    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ GET ALL REVIEWS
const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find().populate("order");
    res.status(200).json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ GET SINGLE REVIEW BY ID
const getReviewById = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id).populate("order");

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    res.status(200).json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ UPDATE REVIEW
const updateReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;

    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { rating, comment },
      { new: true },
    );

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    res.status(200).json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ DELETE REVIEW
const deleteReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    res.status(200).json({ message: "Review deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// export all
module.exports = {
  createReview,
  getReviews,
  getReviewById,
  updateReview,
  deleteReview,
};
